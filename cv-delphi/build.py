import base64, pathlib
S = pathlib.Path('/tmp/claude-0/s/198669060238/scratchpad/cv')
b64 = lambda p: base64.b64encode(pathlib.Path(p).read_bytes()).decode()
F = S / 'node_modules/@fontsource'
faces = ''
for fam, pkg, items in [('Cormorant Garamond', 'cormorant-garamond', [(400,'normal'),(500,'normal'),(600,'normal'),(400,'italic'),(500,'italic')]), ('JetBrains Mono', 'jetbrains-mono', [(400,'normal'),(500,'normal')]), ('Inter', 'inter', [(400,'normal'),(500,'normal'),(600,'normal'),(400,'italic')])]:
    for w, st in items:
        f = F / pkg / 'files' / f'{pkg}-latin-{w}-{st}.woff2'
        faces += f"@font-face{{font-family:'{fam}';font-weight:{w};font-style:{st};src:url(data:font/woff2;base64,{b64(f)}) format('woff2')}}\n"
html = (pathlib.Path(__file__).parent / 'cv.src.html').read_text().replace('/*FONTS*/', faces).replace('PORTRAIT', 'data:image/png;base64,' + b64(S / 'img-000.png'))
(pathlib.Path(__file__).parent / 'Alexander_Sabine_CV_Design_Lead.html').write_text(html)
