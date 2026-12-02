import base64, json, glob, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
imgs = {os.path.splitext(os.path.basename(f))[0]: 'data:image/webp;base64,' + base64.b64encode(open(f, 'rb').read()).decode() for f in sorted(glob.glob('img/*.webp'))}
s = open('booklet.template.html', encoding='utf-8').read().replace('{{IMAGES}}', json.dumps(imgs))
open('index.html', 'w', encoding='utf-8').write(s)
print('index.html', len(s), 'bytes,', len(imgs), 'images')
