# Terrain production and map provenance

The cinematic image is an illustrative valley. Built-in ImageGen generated the 1738 × 905 source with the AgroNexus horizon as its composition and light reference. Both shots place the central far ridge near 40% of the aperture and use the same clip. The camera holds the farm exit and dissolves into the valley across the shared horizon. [Valley master](masters/river-valley.png) · [AgroNexus horizon](../phase-7a/masters/farm-horizon.png)

## Four layers from the project checkout

The map gallery uses the same inland Western Ghats crop and a 740 × 510 display grid in WGS 84 / UTM zone 43N. The bounds and map values were inspected against the local source. The 20 km scale is calculated from the projected crop width. The arrow indicates grid north. Map bins are editorial display ranges with explicit units and a no-data key. They are never operational boundaries or danger levels.

| Layer | Inputs and transformation | Date scope |
| --- | --- | --- |
| Elevation | Reprojected Western Ghats SRTM-derived DEM, approximately 184 m source grid. Bilinear display resampling. Legend in metres. | Underlying SRTM mission acquired in February 2000. Composite file carries no crop-specific acquisition date. |
| Rainfall | Local CHIRPS v2 daily 0.05° grid. Each complete 30-day sequence is summed to millimetres, then nearest-grid-centre sampled without smoothing. | August 1–30, 2018. File metadata and dates were checked. |
| Flow | Project Pysheds cache registered to the input DEM by its matching dimensions and the source configuration. Rendered by maximum contributing pixel count per display cell. | Terrain-derived. Cache generation date unavailable. |
| Composite risk | Cropped from the project’s Western Ghats historical-mode GeoJSON, using the stored `risk` field on a unitless relative scale. Finer polygons are drawn over coarser cells. This is a historical model simulation. | The code configures August 1–30, 2018 for historical rainfall. The cache has no reliable run timestamp or input manifest, so the risk map is labeled by mode only. |

The historical loader fixes the rainfall subset to Kerala. The selected crop lies inside that extent. The initial coastal framing exposed straight diagonal accumulation patterns over flat cells, so all four layers were reframed to an inland crop. The original archive remains untouched.

Run `python docs/phase-7b/render_layers.py <path-to-digitaltwins>` from the portfolio with the project's local DEMs, rainfall cache and historical output available. Rasterio, Pyogrio, xarray, NetCDF support, NumPy and Pillow regenerate the four lossless WebPs and their legend metadata. The portfolio ships the bounded renderings. [Source workflow](../../src/data/multiHazard.ts) · [Renderer](render_layers.py) · [Generated metadata](../../src/data/terrainMaps.json) · [CHIRPS and terms](https://chc.ucsb.edu/data/chirps) · [USGS SRTM](https://www.usgs.gov/centers/eros/science/usgs-eros-archive-digital-elevation-shuttle-radar-topography-mission-srtm-1)

## Valley generation prompt

> Generate a single panoramic 1.92:1 photorealistic documentary view of a fictional river valley, for a horizontal match cut from a low farm shot to a terrain research sequence. Camera is raised above a near grassy bank, a natural 35 mm perspective, looking across a small meandering river curving away through the centre-left of the valley. Near wet gravel and muted sedges visibly give way to shallow slopes, dense trees and simple working fields in the middle distance. Gentle rolling foothills in the distance, left lower and right rising, sky/land boundary at 39–40% of image height in the middle. Soft blue-grey sky, upper-right sun, small realistic white clouds, damp soil and fern green, palette of the attached horizon reference. Eye-level horizon, water level credible, believable erosion and land use, no dramatized catastrophe, no people or buildings, no labels, no topology or data overlay, no imagery of any real specific place. Attached image is a style and horizon reference only. High detail landscape still with no text.
