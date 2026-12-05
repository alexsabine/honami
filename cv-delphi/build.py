import base64, pathlib
S = pathlib.Path('/tmp/claude-0/s/198669060238/scratchpad/cv')
b64 = lambda p: base64.b64encode(pathlib.Path(p).read_bytes()).decode()
F = S / 'node_modules/@fontsource'
faces = ''
for fam, pkg, items in [('IM Fell English', 'im-fell-english', [(400,'normal'),(400,'italic')]), ('IM Fell English SC', 'im-fell-english-sc', [(400,'normal')]), ('Source Serif 4', 'source-serif-4', [(400,'normal'),(600,'normal'),(400,'italic'),(600,'italic')])]:
    for w, st in items:
        f = F / pkg / 'files' / f'{pkg}-latin-{w}-{st}.woff2'
        faces += f"@font-face{{font-family:'{fam}';font-weight:{w};font-style:{st};src:url(data:font/woff2;base64,{b64(f)}) format('woff2')}}\n"
html = (pathlib.Path(__file__).parent / 'cv.src.html').read_text().replace('/*FONTS*/', faces).replace('PORTRAIT', 'data:image/png;base64,' + b64(S / 'img-000.png'))
(pathlib.Path(__file__).parent / 'Alexander_Sabine_CV_Design_Lead.html').write_text(html)
