"""Preflight checks for the two public HTML files and their documentation."""
import base64
import json
import os
from pathlib import Path
import re
import unittest
from unittest.mock import patch
from urllib.parse import unquote, urlsplit

import build
from tools import package


class DistributionTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.game = build.render_page()
        cls.studio = build.render_page(studio=True)

    def embedded(self, page, marker):
        self.assertEqual(page.count(marker), 1)
        start = page.index(marker) + len(marker)
        return json.loads(page[start:page.index(b'</script>', start)])

    def test_public_gift_uses_only_sample_content(self):
        gift = self.embedded(self.game, b'<script id="villa-gift" type="application/json">')
        _, sample, _ = self.embedded(self.studio, b'<script type="application/json" id="bundle">')
        self.assertTrue(gift == sample, 'The editor must start with the public sample')
        self.assertEqual(gift.get('photos'), [])
        for field in ('ktv', 'saveId', 'previewKtv'):
            self.assertNotIn(field, gift)
        self.assertNotIn('src', gift['pianoChart'])
        prefix, encoded = gift['music'].split(',', 1)
        self.assertEqual(prefix, 'data:audio/mpeg;base64')
        self.assertTrue(base64.b64decode(encoded, validate=True) ==
                        (build.ROOT / 'assets/piano.mp3').read_bytes())

    def test_both_pages_are_self_contained(self):
        # Strip binary payloads before scanning the markup and styles.
        external = re.compile(
            rb"""(?:\b(?:src|href)\s*=\s*['"]|url\(\s*['"]?)(?:https?:|file:|//)""", re.I)
        for name, page in [('Windbell', self.game), ('Studio', self.studio)]:
            with self.subTest(name=name):
                self.assertFalse(b'@@' in page, 'Unresolved template variable')
                # Studio also has a prefix constant for importing local MP3s.
                # Count only populated data URLs, including the game's embedded audio.
                audio = re.findall(rb'data:audio/([\w.+-]+);base64,(?=[A-Za-z0-9+/])', page)
                self.assertCountEqual(audio, [b'mpeg', b'wav'])
                markup = re.sub(rb'[A-Za-z0-9+/]{512,}', b'', page)
                self.assertIsNone(external.search(markup))
                self.assertIsNone(re.search(rb'(?i)(?:[A-Z]:[\\/]+Users[\\/]|file:///)', markup))

    def test_studio_has_the_two_alternate_charts(self):
        levels = self.embedded(self.studio, b'<script type="application/json" id="pianoLevels">')
        self.assertEqual(levels, build.piano_variants(build.sample_gift()['pianoChart']))
        self.assertEqual(set(levels), {'easy', 'hard'})
        for level in ('easy', 'medium', 'hard'):
            self.assertTrue(('data-piano="' + level + '"').encode() in self.studio)

    def test_release_contents_and_version(self):
        with patch.object(build, 'render_page', side_effect=lambda studio=False:
                          self.studio if studio else self.game):
            entries = list(package.entries())
        self.assertCountEqual([name for name, _ in entries], [
            'Windbell.html', 'Studio.html', 'START-HERE.txt', 'LICENSE', 'ASSET-LICENSE.txt'])
        files = dict(entries)
        self.assertIs(files['Windbell.html'], self.game)
        self.assertIs(files['Studio.html'], self.studio)
        for name in ('LICENSE', 'ASSET-LICENSE.txt'):
            self.assertEqual(files[name], (build.ROOT / name).read_bytes())
        version = 'v' + package.VERSION
        self.assertIn(version, files['START-HERE.txt'].decode('utf8'))
        self.assertIn('## ' + version, (build.ROOT / 'CHANGELOG.md').read_text('utf8').splitlines())

    def test_document_links(self):
        # Check the relative paths used by Markdown and embedded HTML, even on
        # a case-insensitive checkout. External links are never requested.
        for filename in ('README.md', 'README.en.md', 'CONTRIBUTING.md',
                         'CHANGELOG.md', 'ASSETS.md', 'docs/DEVELOPMENT.md'):
            path = Path(filename)
            text = (build.ROOT / path).read_text('utf8')
            for markdown, html in re.findall(r'\]\(([^)]+)\)|(?:href|src)="([^"]+)"', text):
                link = markdown or html
                with self.subTest(document=filename, link=link):
                    url = urlsplit(link)
                    if url.scheme or url.netloc:
                        continue
                    if not url.path:
                        self.assertIn(f'name="{url.fragment}"', text)
                        continue
                    requested = os.path.normpath(build.ROOT / path.parent / unquote(url.path))
                    target = Path(requested).resolve(strict=True)
                    self.assertTrue(target.is_relative_to(build.ROOT), link)
                    self.assertEqual(str(target), requested, link)
