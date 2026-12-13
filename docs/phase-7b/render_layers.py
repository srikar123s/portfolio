"""Render a common Western Ghats crop from the owner's digitaltwins checkout."""

from pathlib import Path
import json
import sys

import numpy as np
from PIL import Image, ImageColor
import pyogrio
import rasterio
from rasterio.features import rasterize
from rasterio.transform import from_bounds
from rasterio.warp import Resampling, reproject, transform, transform_bounds
import xarray as xr

HERE = Path(__file__).resolve().parent
PORTFOLIO = HERE.parents[1]
PROJECT = Path(sys.argv[1]) if len(sys.argv) > 1 else PORTFOLIO.parent / "digitaltwins"
OUT = PORTFOLIO / "public" / "journey"
CRS = "EPSG:32643"
WGS_BOUNDS = (76.44, 9.55, 77.24, 10.10)
BOUNDS = transform_bounds("EPSG:4326", CRS, *WGS_BOUNDS)
WIDTH, HEIGHT = 740, 510
AFFINE = from_bounds(*BOUNDS, WIDTH, HEIGHT)
SHAPE = (HEIGHT, WIDTH)
NODATA = "#e7e2d6"


def render(name, data, cuts, colors, labels):
    valid = np.isfinite(data)
    if not np.any(valid):
        raise ValueError(f"No data in the shared crop for {name}")
    indexed = np.digitize(data, cuts)
    pixels = np.array([ImageColor.getrgb(color) for color in colors], dtype="uint8")[indexed]
    pixels[~valid] = ImageColor.getrgb(NODATA)
    Image.fromarray(pixels).save(OUT / f"terrain-{name}.webp", lossless=True, method=6)
    return {
        "id": name, "range": [float(data[valid].min()), float(data[valid].max())],
        "coverage": int(valid.sum()),
        "legend": [{"color": color, "label": label} for color, label in zip(colors, labels)],
    }


def project(data, affine, src_crs, method, nodata):
    result = np.full(SHAPE, np.nan, dtype="float32")
    reproject(data, result, src_transform=affine, src_crs=src_crs, src_nodata=nodata,
              dst_transform=AFFINE, dst_crs=CRS, dst_nodata=np.nan, resampling=method)
    return result


with rasterio.open(PROJECT / "data/dem/wg_utm_small.tif") as dem:
    elevation = project(rasterio.band(dem, 1), dem.transform, dem.crs, Resampling.bilinear, dem.nodata)
    flow_source = np.load(PROJECT / "data/dem/wg_flow.npy", mmap_mode="r")
    assert flow_source.shape == dem.shape
    flow = project(flow_source, dem.transform, dem.crs, Resampling.max, 0)
    flow[~np.isfinite(elevation)] = np.nan

with xr.open_dataset(PROJECT / "data/rainfall/chirps-v2.0.2018.days_p05.nc") as source:
    series = source.precip.sel(time=slice("2018-08-01", "2018-08-30"),
                               latitude=slice(9.4, 10.3), longitude=slice(76.3, 77.4))
    assert series.sizes["time"] == 30 and series.attrs["units"] == "mm/day"
    total = series.sum("time", skipna=False).load()
    rows, columns = np.indices(SHAPE)
    x, y = AFFINE * (columns.ravel() + .5, rows.ravel() + .5)
    lon, lat = transform(CRS, "EPSG:4326", x, y)
    rain = total.sel(latitude=xr.DataArray(lat, dims="pixel"),
                     longitude=xr.DataArray(lon, dims="pixel"), method="nearest").values.reshape(SHAPE)

west, south, east, north = transform_bounds(CRS, "EPSG:4326", *BOUNDS)
risk_file = PROJECT / "outputs/western_ghats_historical.geojson"
cells = pyogrio.read_dataframe(risk_file, bbox=(west, south, east, north), columns=["risk", "level"])
cells = cells.to_crs(CRS).dropna(subset=["risk"]).sort_values("level")
assert len(cells) and cells.risk.between(0, 1).all()
risk = rasterize(zip(cells.geometry, cells.risk), out_shape=SHAPE, transform=AFFINE,
                 fill=np.nan, dtype="float32")

layers = [
    render("elevation", elevation, [100, 300, 700, 1100],
           ["#e5dfb7", "#adbc8e", "#718d68", "#536f60", "#293d3a"],
           ["Below 100", "100–<300", "300–<700", "700–<1,100", "1,100 and above"]),
    render("rainfall", rain, [350, 550, 750, 950],
           ["#e4eee5", "#abd3c4", "#66aca7", "#3b768d", "#253f6c"],
           ["Below 350", "350–<550", "550–<750", "750–<950", "950 and above"]),
    render("flow", flow, [10, 100, 1000, 10000],
           ["#e0e8d6", "#a7c5b1", "#689c94", "#326e7a", "#223a63"],
           ["1–9", "10–99", "100–999", "1,000–9,999", "10,000 and above"]),
    render("risk", risk, [.015, .05, .12, .25],
           ["#efe6bd", "#e3ba78", "#c67a49", "#9d4842", "#642e3d"],
           ["Below 0.015", "0.015–<0.05", "0.05–<0.12", "0.12–<0.25", "0.25 and above"]),
]
metadata = {
    "crs": CRS, "boundsWgs84": [west, south, east, north], "width": WIDTH, "height": HEIGHT,
    "spanKm": (BOUNDS[2] - BOUNDS[0]) / 1e3, "riskFeaturesInQuery": len(cells),
    "noData": NODATA, "layers": layers,
}
(PORTFOLIO / "src/data/terrainMaps.json").write_text(json.dumps(metadata, indent=2) + "\n", encoding="utf-8")
print(json.dumps({layer["id"]: [layer["range"], layer["coverage"]] for layer in layers}))
