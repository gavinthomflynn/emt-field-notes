"""Rebuild content/images.js, the width and height of every picture in images/.
Run from the project folder after adding a picture:  python3 tools/image-sizes.py"""
import json, pathlib, struct


def size(p):
    d, i = p.read_bytes(), 2
    while i < len(d):
        marker, n = d[i + 1], struct.unpack('>H', d[i + 2:i + 4])[0]
        if 0xC0 <= marker <= 0xCF and marker not in (0xC4, 0xC8, 0xCC):
            h, w = struct.unpack('>HH', d[i + 5:i + 9])
            return [w, h]
        i += 2 + n


root = pathlib.Path('images')
sizes = {str(p.relative_to(root).with_suffix('')): size(p) for p in sorted(root.rglob('*.jpg'))}
text = json.dumps(sizes, separators=(',', ':'))
pathlib.Path('content/images.js').write_text('/* Made by tools/image-sizes.py */\nconst SIZES = ' + text + ';\n')
print(len(sizes), 'pictures')
