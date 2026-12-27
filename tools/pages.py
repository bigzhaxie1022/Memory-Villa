"""Build a standalone GitHub Pages directory from the public edition."""
import argparse
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
if __name__ == '__main__':
    sys.path.insert(0, str(ROOT))
import build


def render_home(repo):
    if not re.fullmatch(r'[A-Za-z0-9-]+/[A-Za-z0-9_.-]+', repo):
        raise ValueError('Use OWNER/REPOSITORY')
    template = (ROOT / 'site/index.html').read_text('utf8')
    return template.replace('@@repo@@', 'https://github.com/' + repo).encode('utf8')


def pages(repo):
    yield '.nojekyll', b''
    yield 'index.html', render_home(repo)
    for photo in ('cover.jpg', 'postcards.jpg', 'beagle.jpg', 'study.jpg'):
        yield photo, (ROOT / 'docs/images' / photo).read_bytes()
    yield 'play/index.html', build.render_page()
    yield 'studio/index.html', build.render_page(studio=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--repo', default='bigzhaxie1022/Memory-Villa')
    args = parser.parse_args()
    target = ROOT / 'dist/site'
    for name, data in pages(args.repo):
        path = target / name
        path.parent.mkdir(exist_ok=True, parents=True)
        path.write_bytes(data)
        print(name, len(data))
