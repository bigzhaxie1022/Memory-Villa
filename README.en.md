![Memory Villa · A walkable love letter from Windbell Island](docs/images/cover.jpg)

<p align="center"><a href="README.md">简体中文</a> · <b>English</b>　 |　 <a href="#play">Play offline</a> · <a href="#studio">Make a gift</a> · <a href="#tech">How it works</a></p>

# Memory Villa · A letter from Windbell Island

**[Play online](https://bigzhaxie1022.github.io/Memory-Villa/play/) · [Make a gift](https://bigzhaxie1022.github.io/Memory-Villa/studio/) · [Demo video](https://github.com/bigzhaxie1022/Memory-Villa/releases/download/v1.0.0/Memory-Villa-Demo-v3.mp4) · [Offline ZIP](https://github.com/bigzhaxie1022/Memory-Villa/releases/download/v1.0.0/Memory-Villa-v1.0.0-offline.zip)**

Use desktop Chrome and choose **English** on the [island homepage](https://bigzhaxie1022.github.io/Memory-Villa/?lang=en) or in either app. Each app loads about 39 MB. Photos and music are processed locally in your browser.

For our anniversary, I wanted to give my partner a love letter they could walk into. I hung a travel album by the dining table, tucked a second letter behind a photograph, and packed the whole house into a single HTML file.

With **Gift Studio**, you can hang your own photos on the wall and turn a favorite song into a rhythm game. Send one file. The person who opens it can walk through the house and discover what you left for them.

![Gameplay from the front door to the postcard wall, the beagle in the garden and the study under the stars](docs/images/tour.webp)

This first-person game runs on vanilla JavaScript and WebGL 2. Explore two floors and a garden with **43 discoveries**, **20 postcards** and **three mini-games**. Both the game and Studio work in English and Chinese.

<a name="play"></a>

## Play offline

Already have the HTML files? Open either one in desktop Chrome with WebGL 2 enabled. To build from source, run the command for the file you want in the project root. Only the Python 3.10+ standard library is required.

| Goal | Build command | File to open |
| --- | --- | --- |
| Visit Windbell Island | `python build.py` | `dist/Windbell.html` |
| Make a gift | `python build.py --studio` | `dist/Studio.html` |

**Select English on the title screen or while exploring.** Switch back with **中文** at any time during a walk. For a first visit, choose **Quick Tour** to skip the story puzzles. Press **E** at the postcard wall, click a card and browse with the left and right arrow keys. Close the album with **Esc** and press **M** for the map. Pick **Garden → Side yard** to meet the beagle, then **Upstairs → Study** to examine the picture frame on the desk.

| Move | Look around | Interact | Close | Map (Quick Tour only) |
| --- | --- | --- | --- | --- |
| WASD | Arrow keys or mouse drag | E | Esc | M |

![Ground floor map showing the visitor’s position and direction at the postcard wall, with six destinations on the right](docs/images/guide-en.jpg)

The map covers **20 destinations** across **Ground**, **Upstairs** and **Garden**. Click a room or its directory entry to travel there. Quick Tour opens every room and lets you try each mini-game without changing your story save.

**Full Story** begins with a letter from Lan to Che. Check the red mailbox by the front door for a clue. Find your way upstairs through the gym and look for a ferry ticket at Pier 7 to enter the maze. You can also surf in the pool or try the rhythm game in the media room. The sample letters, clues and answers follow your language choice. Progress is saved in the current browser.

<details>
<summary>Explore four corners of the villa</summary>

<table>
<tr>
<td width="50%" valign="top"><img src="docs/images/postcards.jpg" width="100%" alt="Twenty postcards pinned around a wooden map"><br><b>Dining room</b> · Pick a postcard to open the album.</td>
<td width="50%" valign="top"><img src="docs/images/beagle.jpg" width="100%" alt="A beagle looking up on the garden path"><br><b>Side yard</b> · Step outside and the beagle runs over.</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="docs/images/reading-nook.jpg" width="100%" alt="A burgundy sofa beneath a brass bell emblem by the fire"><br><b>Reading nook</b> · Spot the bell on the banner and rug.</td>
<td width="50%" valign="top"><img src="docs/images/study.jpg" width="100%" alt="A desk under a starry ceiling overlooking the terrace"><br><b>Study</b> · Look up from the letter. Someone’s outside.</td>
</tr>
</table>

</details>

<a name="studio"></a>

## Make it your own

Open `Studio.html` to edit on the left and preview on the right. For this gift I picked four screenshots. Look for the beagle in the top left, then find the same photo on the dining room wall in the exported game.

<table>
<tr>
<td width="50%"><img src="docs/images/studio-wall-en.jpg" width="100%" alt="Four selected photos in the Studio preview"><br><b>In Studio</b> · Pick photos and star a favorite.</td>
<td width="50%"><img src="docs/images/wall-en.jpg" width="100%" alt="The same photos on the wall in the exported game"><br><b>In the gift</b> · Walk over and press E to browse.</td>
</tr>
</table>

1. Add your names, anniversary and two letters for the study. Leave a clue for the front door in the mailbox greeting.
2. Pick or drop up to 20 photos. Star one for the desk frame and computer screen. Island postcards fill any empty spaces.
3. Edit the entrance and gym questions. Keep the piano track, choose an MP3 or turn background music off.
4. Under **Karaoke**, pick a difficulty for *Waiting for You* or import an MP3. Listen to the preview and adjust note timing.
5. Select **Playtest** to play through the gift, then **Export gift** to save a single HTML file. Use **Open gift** in Studio to reopen that file for editing.

Switching languages updates the sample copy and preserves what you wrote. The gift opens in the language you selected.

> **Before sharing**　Studio has no autosave. Photos are resized to at most 1600 pixels on the long edge. The entire MP3, including its tags, is embedded even when the KTV game uses a short excerpt. Anyone with the HTML can extract its photos, text, answers and audio. Check the contents and permissions before sharing.

<a name="tech"></a>

## How it works

### From an MP3 to a four-key rhythm game

![Hard mode in Studio with separate rows for holds and taps](docs/images/holds-en.jpg)

**Bring your own track.** Studio decodes the MP3 locally with Web Audio. Every 10 ms the [chart generator](studio/rhythm.js) measures new energy across frequency bands to find note onsets. It keeps a rhythmically consistent sequence, leaving at least 670 ms between taps on Easy and 440 ms on Standard. Choose the full song or a 50-second excerpt. The [game](src/games.js) judges input against the audio playback clock so dropped frames don’t accumulate timing drift.

**Try the built-in track.** The [excerpt tool](tools/piano-chart.cjs) finds a break between phrases in *Waiting for You* at 50.66 seconds. Easy has 64 notes. Medium has 97, including 12 holds. Hard adds [eight taps](content/piano-accents.json) on other keys during those holds. Play after three beeps and score 80 to pass on any difficulty.

### Win a rhythm game and three monitors light up next door

<table>
<tr>
<td width="50%" valign="top"><img src="docs/images/locked.jpg" width="100%" alt="Three monitors showing padlocks"><br>Before the rhythm game</td>
<td width="50%" valign="top"><img src="docs/images/unlocked.jpg" width="100%" alt="A sailboat, fireworks and credits on the same three monitors"><br>After a win, back at the same desk</td>
</tr>
</table>

When the [rhythm game](src/games.js) fires `onWin`, [the story script](src/story.js) calls `light91()` to redraw three covers on Canvas. The [renderer](src/scene.js) updates the monitors’ WebGL textures without reloading the scene.

### Keeping the picture and the controls in sync

| Detail | Implementation |
| --- | --- |
| Clicking a tilted postcard | The [Canvas artwork](src/stationery.js) and the [album viewer](src/story.js) share each card’s position, dimensions and rotation. HTML buttons scale with the enlarged board. |
| Walking past a swinging door | [Collision detection](src/walk.js) and the [vertex shader](src/scene.js) use the same hinge and opening angle. The area blocked by the door moves with it. |
| Finding yourself on the map | The [SVG guide](src/guide.js) projects the player’s world coordinates and heading onto a floor plan. Rooms and directory entries share arrival points so you can walk on from either. |

### Fitting a villa into a single file

![Python builds the game and Studio from shared assets and code. Studio exports the personalized game in the browser.](docs/images/build-flow.svg)

The [Python build](build.py) assembles the page and scripts in order, then embeds the questions, scene bundles, material indices and audio. The [WebGL 2 renderer](src/scene.js) unpacks the scene data with the browser’s `DecompressionStream`, reconstructs quantized, delta-encoded geometry and samples 3D ambient occlusion textures in the shader.

The four scene bundles in this build total **110.54 MB** uncompressed and **25.20 MB** with gzip, a **77% reduction**. The finished HTML file is **39.12 MB** including Base64 overhead, audio and the rest of the page. Sizes use decimal MB.

**What happens when you reopen a gift?** [Studio](studio/studio.js) reads the `villa-gift` JSON block, validates the photos, text, puzzles and audio, then combines that data with its own copy of the game. Scripts from the imported file stay behind.

## Development and tests

Run `python -m unittest discover -s tests` from the project root to check the questions, scene buffers, offline build and documentation links without writing to `dist/`. Optionally run `node tests/rhythm.test.cjs` with Node.js to test chart generation across different tempos and silent passages.

[Offline guide](docs/START-HERE.txt) · [Development and browser checks](docs/DEVELOPMENT.md) · [Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md)

## License and assets

The program code uses the [MIT License](LICENSE). Separate [asset terms](ASSET-LICENSE.txt) apply to models, textures, audio and screenshots. You may use and modify these assets for personal, non-commercial purposes. Keep the **Memory Villa contributors** credit when sharing complete games or gifts. Separate distribution of assets or commercial use of the assets requires separate permission.

Some architecture and furniture were made with AI assistance. See [assets and credits](ASSETS.md) for their origins and details on sharing offline files.
