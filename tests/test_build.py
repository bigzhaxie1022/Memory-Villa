"""Offline checks. Run from the project root with python -m unittest discover -s tests."""
import base64
import gzip
import html
import json
import re
import unittest
from unittest.mock import Mock

import build


ASSETS = build.ROOT / 'assets'


class QuestionsTest(unittest.TestCase):
    def setUp(self):
        self.data = json.loads((build.ROOT / 'content/questions.json').read_bytes())

    def test_current_questions(self):
        build.validate_questions(self.data)

    def test_bilingual_sample(self):
        samples = build.sample_texts()
        gift = build.sample_gift()
        for key, sample in samples.items():
            with self.subTest(language=key):
                for door, group in self.data.items():
                    questions = sample['questions'][door]['questions']
                    structure = lambda q: (q['type'], q.get('audio'), len(q.get('options', [])))
                    self.assertEqual(list(map(structure, questions)), list(map(structure, group['questions'])))
                    for i, q in enumerate(questions):
                        self.assertEqual(gift['questions'][door]['questions'][i]['template'], i)
                        self.assertLessEqual(len(q['q']), 80)
                entry = sample['questions']['villa-lock']['questions']
                self.assertIn(entry[1]['answer'], sample['welcome'])
                self.assertEqual(entry[2]['answer'], sample['sender'])
                self.assertEqual(set(gift['templateFields']), set(sample) - {'questions'})

    def test_empty_door(self):
        self.data['villa-lock']['questions'] = []
        with self.assertRaisesRegex(ValueError, 'villa-lock'):
            build.validate_questions(self.data)

    def test_choice_indices(self):
        question = dict(type='choice', q='Example', options=['A', 'B'])
        self.data['map-lock']['questions'] = [question]
        for value in (-1, 2, True, '0', None):
            question['answer'] = value
            with self.subTest(value=value), self.assertRaisesRegex(ValueError, 'map-lock / question 1'):
                build.validate_questions(self.data)

    def test_fill_requires_typable_answer(self):
        question = dict(type='fill', q='Example')
        self.data['villa-lock']['questions'] = [question]
        for value in (' ', 0, 'a' * 65, '🌊' * 33):
            question['answer'] = value
            with self.subTest(value=value), self.assertRaises(ValueError):
                build.validate_questions(self.data)

    def test_question_text_cannot_end_script(self):
        self.data['villa-lock']['questions'][0]['q'] = '</script> & 海'
        path = Mock()
        path.name = 'questions.json'
        path.read_text.return_value = json.dumps(self.data)
        result = build.inline_json(path)
        self.assertNotIn('<', result)
        self.assertEqual(json.loads(result), self.data)


class SceneTest(unittest.TestCase):
    def test_buffers_and_draw_lists(self):
        for name in ('house', 'interior', 'garden', 'decor'):
            with self.subTest(bundle=name):
                packed = gzip.decompress((ASSETS / f'{name}.bin.gz').read_bytes())
                layout = json.loads((ASSETS / f'{name}-index.json').read_bytes())
                data = json.loads((ASSETS / f'{name}.json').read_bytes())
                if name == 'decor':
                    parts = json.loads((ASSETS / 'decor-parts.json').read_bytes())
                    materials = data
                else:
                    parts, materials = data['parts'], data['materials']

                # Each vertex has 8 32-bit components in both representations.
                meshes = set()
                for dst, src, count in layout['mesh']:
                    self.assertGreaterEqual(min(src, dst, count), 0)
                    self.assertLessEqual(src + 32 * count, len(packed))
                    self.assertLessEqual(dst + 32 * count, layout['size'])
                    meshes.add((dst, count))

                raw = {}
                for dst, src, size in layout['raw']:
                    self.assertGreaterEqual(min(src, dst, size), 0)
                    self.assertLessEqual(src + size, len(packed))
                    self.assertLessEqual(dst + size, layout['size'])
                    raw[dst] = size

                for pos, count, offset, length, kind, material, upper in parts:
                    self.assertIn((pos, count), meshes)
                    self.assertIn(kind, (5123, 5125))
                    self.assertLessEqual(length * (2 if kind == 5123 else 4), raw[offset])
                    self.assertIn(str(material), materials)
                    self.assertIsInstance(upper, bool)

    def test_single_file(self):
        page = build.render_page()
        self.assertFalse(b'@@' in page, 'Unresolved asset placeholder')
        self.assertIsNone(re.search(rb'(?i)(?:src|href)\s*=\s*["\'](?:https?:)?//', page))
        for path in [*ASSETS.glob('*.bin.gz'), *ASSETS.glob('lighting-*.bin'), ASSETS / 'piano.mp3']:
            self.assertInBytes(page, base64.b64encode(path.read_bytes()), path.name)
        self.assertEqual(page.count(b'data:audio/wav;base64,UklGR'), 1)  # listening puzzle
        self.assertEqual(page.count(b'data:audio/mpeg;base64,'), 1)  # room and karaoke share the MP3

    def test_piano_chart(self):
        chart = build.sample_gift()['pianoChart']
        self.assertNotIn('src', chart)
        notes = chart['notes']
        self.assertLessEqual(chart['length'] + 3, 60)
        self.assertGreater(len(notes) / chart['length'], 1.65)
        holds = [note for note in notes if 'dur' in note]
        self.assertEqual({n['lane'] for n in holds}, {'up', 'down', 'left', 'right'})
        self.assertTrue(all(.6 <= n['dur'] <= 1.25 for n in holds))
        self.assertGreaterEqual(notes[0]['time'], 1)
        self.assertLessEqual(notes[-1]['time'] + notes[-1]['dur'], chart['length'] - chart['fade'])
        for i, note in enumerate(notes):
            self.assertIn(note['lane'], ('up', 'down', 'left', 'right'))
            if i:
                prior = notes[i-1]
                self.assertNotEqual(prior['lane'], note['lane'])
                self.assertGreaterEqual(round(note['time'] - prior['time'], 3), .33)
                self.assertGreaterEqual(round(note['time'] - prior['time'] - prior.get('dur', 0), 3), .17)

    def test_studio_piano_levels(self):
        chart = build.sample_gift()['pianoChart']
        original = json.loads(json.dumps(chart))
        levels = build.piano_variants(chart)
        self.assertEqual(chart, original)
        for level, notes, holds in [('easy', 64, 6), ('medium', 97, 12), ('hard', 105, 12)]:
            sequence = chart['notes'] if level == 'medium' else levels[level]
            self.assertEqual(len(sequence), notes)
            self.assertEqual(sum('dur' in n for n in sequence), holds)
            self.assertEqual(sequence[-1], chart['notes'][-1])
            released = {}
            previous = 0
            for n in sequence:
                lane, time = n['lane'], n['time']
                self.assertIn(lane, ('up', 'down', 'left', 'right'))
                self.assertGreaterEqual(round(time - previous, 2), .33)
                self.assertGreaterEqual(round(time - released.get(lane, 0), 2), .17)
                released[lane] = time + n.get('dur', 0)
                previous = time
        self.assertTrue(all(n in levels['hard'] for n in chart['notes']))
        for tap in levels['hard']:
            if tap not in chart['notes']:
                self.assertTrue(any(n['time'] < tap['time'] < n['time'] + n.get('dur', 0)
                                    for n in chart['notes']))

    def test_studio_contains_the_same_playable_game(self):
        studio = build.render_page(studio=True)
        marker = b'<script type="application/json" id="bundle">'
        bundle = studio.split(marker, 1)[1].split(b'</script>', 1)[0]
        before, gift, after = json.loads(bundle)
        self.assertEqual(gift['version'], 1)
        self.assertEqual(gift['photos'], [])
        self.assertNotIn('ktv', gift)
        self.assertNotIn('saveId', gift)
        # One copy is visible in Studio. The other travels in the gift template.
        standalone_head = before.encode('utf8')
        studio_head = studio.split(marker, 1)[0]
        for name in ('ASSET-LICENSE.txt', 'LICENSE'):
            notice = html.escape((build.ROOT / name).read_text('utf8').strip(), quote=False).encode('utf8')
            self.assertInBytes(standalone_head, notice, 'gift ' + name)
            self.assertInBytes(studio_head, notice, 'studio ' + name)
        self.assertFalse('data:audio/mpeg' in before + after, 'Background music must be replaceable')
        standalone = (before + build.script_json(gift) + after).encode('utf8')
        self.assertTrue(standalone == build.render_page(), 'Studio and game builds diverged')

    def assertInBytes(self, page, content, name):
        # Avoid dumping a multi-megabyte page on failure.
        self.assertTrue(content in page, f'{name} was not embedded')

