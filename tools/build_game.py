from pathlib import Path
import base64, re
source = Path('Snow_Adventures.html').read_text(encoding='utf-8')
css = Path('game-art/fairytale.css').read_text(encoding='utf-8')
css = css.replace('@@HERO_SHEET@@', base64.b64encode(Path('game-art/heroes.webp').read_bytes()).decode('ascii'))
js = Path('game-art/fairytale.js').read_text(encoding='utf-8')
marker = "$('#home').onclick=home;"
assert source.count(marker) == 1, 'Game bootstrap changed'
assert source.count('</style>') == 1, 'Styles changed'
source = source.replace('</style>', css + '\n</style>', 1).replace(marker, js + '\n' + marker, 1)
dest = Path('app/src/main/assets/index.html')
dest.parent.mkdir(parents=True, exist_ok=True)
dest.write_text(source, encoding='utf-8')
scripts = re.findall(r'<script[^>]*>(.*?)</script>', source, re.S)
assert len(scripts)==1 and 'fairy-stage' in scripts[0], 'Theme injection failed'
Path('game-syntax-check.js').write_text(scripts[0], encoding='utf-8')
print('Game prepared:', dest, dest.stat().st_size, 'bytes')
