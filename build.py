"""Build the offline edition from the files next to this script."""

import argparse
import base64
import html
import io
import json
import math
import re
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent
# All fragments share one classic script. Define the scene and games before
# loading story state, then attach the guide and boot the renderer last.
ORDER = ('shell.html', 'language.js', 'walk.js', 'stationery.js', 'art.js', 'harbor.js', 'scene.js', 'challenges.js',
         'games.js', 'story.js', 'guide.js', 'startup.js', 'end.html')
PLACEHOLDER = re.compile(r'@@([\w.-]+)@@')


def validate_questions(data):
    """Reject unplayable doors before replacing an existing offline build."""
    for door in ('villa-lock', 'map-lock'):
        group = data.get(door) if isinstance(data, dict) else None
        items = group.get('questions') if isinstance(group, dict) else None
        if not isinstance(items, list) or not items:
            raise ValueError(f'questions.json / {door} needs at least one question')
        for number, item in enumerate(items, 1):
            label = f'questions.json / {door} / question {number}'
            if not isinstance(item, dict) or not isinstance(item.get('q'), str) or not item['q'].strip():
                raise ValueError(f'{label} needs question text')
            answer = item.get('answer')
            if item.get('type') == 'fill':
                if not isinstance(answer, str) or not answer.strip():
                    raise ValueError(f'{label} needs a text answer')
                if len(re.sub(r'\s', '', answer).encode('utf-16-le')) > 128:
                    raise ValueError(f'{label} exceeds the 64-character input limit')
            elif item.get('type') == 'choice':
                options = item.get('options')
                if not isinstance(options, list) or not all(isinstance(o, str) and o.strip() for o in options):
                    raise ValueError(f'{label} needs text options')
                if type(answer) is not int or not 0 <= answer < len(options):
                    raise ValueError(f'{label} needs a zero-based answer index within options')
            else:
                raise ValueError(f'{label} must use fill or choice')


def inline_json(path):
    data = json.loads(path.read_text('utf8'))
    if path.name == 'questions.json':
        validate_questions(data)
    return script_json(data)


def script_json(data):
    # A literal closing script tag can terminate even a JSON script element.
    return json.dumps(data, ensure_ascii=False, allow_nan=False,
                      separators=(',', ':')).replace('<', r'\u003c')


def sample_texts():
    gift = json.loads((ROOT / 'content/gift.json').read_bytes())
    gift['questions'] = json.loads((ROOT / 'content/questions.json').read_bytes())
    english = json.loads((ROOT / 'content/sample.en.json').read_bytes())
    validate_questions(english['questions'])
    validate_questions(gift['questions'])
    return {'zh': {k: gift[k] for k in english}, 'en': english}


def sample_gift():
    gift = json.loads((ROOT / 'content/gift.json').read_bytes())
    sample = sample_texts()['zh']
    gift['templateFields'] = [k for k in sample if k != 'questions']
    gift['questions'] = sample['questions']
    for group in gift['questions'].values():
        for index, question in enumerate(group['questions']):
            question['template'] = index
    track = (ROOT / 'assets/piano.mp3').read_bytes()
    gift['music'] = 'data:audio/mpeg;base64,' + base64.b64encode(track).decode('ascii')
    gift['pianoChart'] = json.loads((ROOT / 'content/piano-chart.json').read_bytes())
    return gift


def bell_clue():
    """Three chimes for the listening puzzle."""
    rate = 16000
    notes = [(0.3, 660), (1.4, 880), (2.5, 990)]
    samples = [0.] * int(rate * (notes[-1][0] + 1.6))
    for start, freq in notes:
        for i in range(rate):
            t = i / rate
            phase = math.tau * t * freq
            amp = min(1, t * 180) * math.exp(-t * 5)
            samples[int(rate * start) + i] += amp * (
                math.sin(phase) + .22 * math.sin(phase * 2.01) + .35 * math.sin(phase / 2))
    out = io.BytesIO()
    with wave.open(out, 'wb') as wav:
        wav.setparams((1, 1, rate, 0, 'NONE', 'NONE'))
        wav.writeframes(bytes(max(0, min(255, round(128 + 52 * v))) for v in samples))
    return out.getvalue()


def offline_notices():
    # Keep credit and both sets of terms with the file when it leaves the repository.
    texts = [(ROOT / name).read_text('utf8').strip() for name in ('ASSET-LICENSE.txt', 'LICENSE')]
    body = html.escape('\n\n'.join(texts), quote=False)
    return ('<details class="credits"><summary>署名与许可 · Credits</summary>'
            '<pre tabindex="0">' + body + '</pre></details>')


def piano_variants(chart):
    # Thin close taps, keeping each phrase's hold onset and the final release.
    easy = []
    keep_hold = False
    for note in chart['notes']:
        if 'dur' in note:
            if not keep_hold:
                note = {'time': note['time'], 'lane': note['lane']}
            keep_hold = not keep_hold
        elif easy and round(note['time'] - easy[-1]['time'], 2) < .44:
            continue
        easy.append(note)

    # Restore quieter attacks absorbed by the medium holds, on a free key.
    accents = json.loads((ROOT / 'content/piano-accents.json').read_bytes())
    hard = sorted(chart['notes'] + accents, key=lambda n: n['time'])
    return {'easy': easy, 'hard': hard}


def render_page(studio=False):
    notices = offline_notices()
    template = '\n'.join((ROOT / 'src' / part).read_text('utf8') for part in ORDER)
    if '@@' in PLACEHOLDER.sub('', template):
        raise ValueError('Malformed @@asset@@ placeholder in src/')

    def embed(match):
        name = match[1]
        if name == 'notices':
            return notices
        if name == 'samples':
            return script_json(sample_texts())
        if name == 'gift.json':
            return match[0]
        path = ROOT / 'assets' / name
        if name.endswith('.json'):
            return inline_json(path)
        data = bell_clue() if name == 'bells.wav' else path.read_bytes()
        return base64.b64encode(data).decode('ascii')

    before, after = PLACEHOLDER.sub(embed, template).split('@@gift.json@@')
    gift = sample_gift()
    if not studio:
        return (before + script_json(gift) + after).encode('utf8')

    # Store the trusted game shell once. The studio only replaces the JSON
    # between these two halves, never scripts from a previously exported file.
    folder = ROOT / 'studio'
    page = (folder / 'index.html').read_text('utf8')
    cover = (ROOT / 'docs/images/study.jpg').read_bytes()
    values = {
        'notices': notices,
        'style.css': (folder / 'style.css').read_text('utf8'),
        'rhythm.js': (folder / 'rhythm.js').read_text('utf8'),
        'studio.js': (folder / 'studio.js').read_text('utf8'),
        'language.js': (ROOT / 'src/language.js').read_text('utf8').replace(
            '@@samples@@', script_json(sample_texts())),
        'stationery.js': (ROOT / 'src/stationery.js').read_text('utf8'),
        'study.jpg': base64.b64encode(cover).decode('ascii'),
        'bundle': script_json([before, gift, after]),
        'piano-levels': script_json(piano_variants(gift['pianoChart'])),
    }
    return PLACEHOLDER.sub(lambda m: values[m[1]], page).encode('utf8')


def build(studio=False):
    page = render_page(studio)
    target = ROOT / 'dist' / ('Studio.html' if studio else 'Windbell.html')
    target.parent.mkdir(exist_ok=True)
    target.write_bytes(page)
    print(target, target.stat().st_size)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--studio', action='store_true', help='Build the offline gift editor instead')
    build(parser.parse_args().studio)
