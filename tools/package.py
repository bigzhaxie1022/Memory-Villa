"""Create the offline ZIP from public sources, ignoring any existing dist/."""
from hashlib import sha256
from pathlib import Path
import sys
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[1]
if __name__ == '__main__':
    sys.path.insert(0, str(ROOT))
import build

VERSION = '1.0.0'


def entries():
    yield 'START-HERE.txt', (ROOT / 'docs/START-HERE.txt').read_bytes()
    yield 'Windbell.html', build.render_page()
    yield 'Studio.html', build.render_page(studio=True)
    for notice in ('LICENSE', 'ASSET-LICENSE.txt'):
        yield notice, (ROOT / notice).read_bytes()


def package():
    folder = ROOT / 'release'
    folder.mkdir(exist_ok=True)
    target = folder / f'Memory-Villa-v{VERSION}-offline.zip'
    if target.exists():
        raise SystemExit(f'Already exists: {target}. Move the old archive before rebuilding.')
    # Finish both builds before creating an archive.
    files = list(entries())
    # Fixed timestamps and file modes keep local paths and machine metadata out.
    with ZipFile(target, 'x') as archive:
        for name, data in files:
            item = ZipInfo(name)
            item.create_system = 3
            item.external_attr = 0o100644 << 16
            archive.writestr(item, data, compress_type=ZIP_DEFLATED)
    print(sha256(target.read_bytes()).hexdigest(), target.name, sep='  ')


if __name__ == '__main__':
    package()
