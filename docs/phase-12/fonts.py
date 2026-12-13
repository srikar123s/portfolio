"""Pin display optics at 48 and weight 400. Preserve the masters and every glyph. OFL 1.1, see public/licenses/newsreader-LICENSE.txt."""
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
base=Path('src/assets/fonts')
for style in ('normal','italic'):
    font=TTFont(base/f'newsreader-latin-standard-{style}.woff2',recalcTimestamp=False)
    out=instantiateVariableFont(font,{'wght':400,'opsz':48},inplace=False)
    out.flavor="woff2"
    out.recalcTimestamp=False
    path=base/f'newsreader-400-optical-{style}.woff2'
    out.save(path)
    assert font.getBestCmap()==TTFont(path).getBestCmap()
    print(path,path.stat().st_size)
