# Memory Villa · 开发说明 / Development guide

## 本地构建 / Build locally

在仓库根目录运行。以下命令只需 Python 3.10+ 标准库。请保留 `docs/images/study.jpg`，制作室用它作预览背景。

Run from the repository root with Python 3.10 or newer. Keep `docs/images/study.jpg` in the checkout. Studio uses it for the preview background. The commands below require only the standard library.

```sh
python -m unittest discover -s tests
python build.py
python build.py --studio
```

测试在内存中检查题库、四组场景数据和单页内容。后两条命令分别生成示例游戏 `dist/Windbell.html` 和礼物制作室 `dist/Studio.html`，会覆盖同名文件。在支持 WebGL 2 的桌面版 Chrome 打开这个文件。编辑源码后请重新构建。

Tests render in memory. The two builds replace `dist/Windbell.html` and `dist/Studio.html` respectively. Open the result in desktop Chrome with WebGL 2. Edit the source files and rebuild to make changes.

## 文件入口 / Source map

[build.py](../build.py) 的 `ORDER` 定义加载顺序。页面开头和结尾之间的 JavaScript 共享一个脚本作用域。新增脚本时请显式加入顺序表，避免重复定义顶层名称。

The fragments share a single script scope. Add new files to `ORDER` explicitly and keep top-level names distinct.

| 文件 / File | 职责 / Responsibility |
| --- | --- |
| [language.js](../src/language.js) · [sample.en.json](../content/sample.en.json) | 界面切换与示例内容。两套题库的顺序和类型应一致。制作室只切换带示例标记的字段和题目，旧礼物默认保留原文。 / Language switching and English sample content. Keep the question order and types aligned. Only linked defaults change language. Older gifts retain their text. |
| [shell.html](../src/shell.html) · [end.html](../src/end.html) | 页面框架、样式、对话框 / Page, styles and dialog templates |
| [walk.js](../src/walk.js) | 以米为单位的坐标、建筑、移动和门扇碰撞 / Coordinates, geometry, movement and door collisions |
| [studio.js](../studio/studio.js) · [index.html](../studio/index.html) | 礼物制作、试玩及导入导出 / Editor, preview, import and export |
| [rhythm.js](../studio/rhythm.js) | KTV 歌曲的频谱变化、拍点筛选与自动制谱 / Onset detection, pulse estimation and chart generation |
| [stationery.js](../src/stationery.js) | 制作室与游戏共用的旅行墙、明信片及信纸 / Shared travel wall, postcards and letters |
| [art.js](../src/art.js) · [harbor.js](../src/harbor.js) | 房间与渡口装饰 / Room and harbor art |
| [scene.js](../src/scene.js) | 场景包解码、WebGL 2 渲染、角色动画 / Scene decoding, rendering and characters |
| [challenges.js](../src/challenges.js) · [games.js](../src/games.js) | 谱面、小游戏与结果回调 / Challenge data and game callbacks |
| [story.js](../src/story.js) | 交互、存档、门锁与奖励 / Interaction, saves, locks and rewards |
| [guide.js](../src/guide.js) · [startup.js](../src/startup.js) | 楼层导览、模式选择与音频协调 / Floor plans, mode selection and audio |

## 修改数据 / Editing data

- **礼物 / Gift**　[示例内容](../content/gift.json) 与题库、背景音乐合并为版本 1 的 JSON。制作室把它放进游戏模板的 `villa-gift` 节点。导入只读取并检查此节点，重新打包使用当前模板。Studio embeds version 1 content in the game shell. Reopening an export reads only its content and uses the current shell for the next build.
- **题库 / Questions**　[questions.json](../content/questions.json) 中 `villa-lock` 对应入户，`map-lock` 对应健身房。填空答案用字符串，选择题用从 0 开始的选项编号。题干和选项按纯文本显示。Use string answers for fill-ins and zero-based indices for choices. Question text is displayed literally.
- **场景 / Scenes**　每个 `.bin.gz` 与同名材质数据和 `-index.json` 配套。打包脚本嵌入现有场景包，不从 GLB 导出模型。Each compressed bundle must match its metadata and index. The build embeds existing bundles and does not export models from GLB.
- **绘制列表 / Draw lists**　前三组的绘制列表位于各自 JSON 的 `parts`，装饰物另见 [decor-parts.json](../assets/decor-parts.json)。每行依次为顶点字节偏移、顶点数、索引字节偏移、索引数、WebGL 索引类型、材质编号和上层标志。Each tuple contains vertex byte offset, vertex count, index byte offset, index count, index type, material ID and upper-floor flag.
- **动态贴图 / Dynamic textures**　`scene.js` 的 `paintedSlots` 按材质编号为 20040、20041 和 40513 提供绘图。新增贴图不要依赖压缩体积。Use stable material IDs to select procedural artwork. Image sizes can change after compression.
- **存档 / Saves**　示例的完整故事读写浏览器里的 `memory-villa-windbell-story`。每次导出和试玩分配独立的存档标识，快速参观使用临时进度。Full Story uses a distinct local storage key for each preview and export. Quick Tour keeps changes in memory.

## KTV 自动谱 / Automatic KTV charts

内置曲和自选 MP3 使用不同的配置。礼物里的 `pianoLevel` 记录内置难度，旧礼物缺少此字段时默认为中等。切回内置曲时，制作室从内置数据重建谱面。换掉或关闭环境音乐后，内置挑战仍保留原钢琴录音。

The built-in chart and an imported MP3 have separate settings. Studio restores the built-in difficulty from `pianoLevel`, defaulting to Medium for older gifts. It rebuilds the chart from bundled data. Replacing or muting room music keeps the piano challenge playable.

| 曲目 / Track | 谱面 / Chart | 通过分数 / Pass |
| --- | --- | --- |
| 《等你回家》 / Waiting for You | 简单 Easy 64 音符 / 6 长音 · 中等 Medium 97 / 12 · 困难 Hard 105 / 12 | 80 |
| 自选 MP3 / Imported song | 轻松 Easy · 标准 Standard，均为单键 / taps only | 60 · 75 |

[构建脚本](../build.py)从中等谱面派生简单和困难两档。改动中等谱面后请同步检查[困难档的附加拍点](../content/piano-accents.json)，确认额外短音落在长音内且用的是另一方向键。The builder derives both variants from Medium. When revising the chart, check that each extra tap in Hard lands during a hold on a different key.

制作室用 Web Audio 解码本地 MP3，每 10 毫秒分析一次频谱变化，选取起音清晰且节奏连贯的按键。标准和轻松的最短间隔分别为 440 和 670 毫秒。生成的音符时间相对片段起点计算，游戏以原曲播放位置判定，单独应用用户设定的偏移。默认 [钢琴谱面](../content/piano-chart.json) 由[选段脚本](../tools/piano-chart.cjs)找出钢琴原曲中音量回落、起音间隔较长的位置，在下一句前结束。长音后留出至少 170 毫秒松键，含倒数最多一分钟，80 分过关。可选用 Node.js 运行 `node tests/rhythm.test.cjs`，用不同间隔的测试脉冲检查时间、密度和静音段。

Studio decodes local MP3s with Web Audio and measures spectral changes every 10 ms. Standard and Easy use minimum note gaps of 440 and 670 ms. Timing follows the media clock relative to the selected start, with a separate user offset. The default challenge ends at a break in the piano track and includes sustained notes. Run `node tools/piano-chart.cjs` with FFmpeg installed to print the chart JSON. Regular builds use the bundled chart and need neither tool. Run `node tests/rhythm.test.cjs` with Node.js to check synthetic impulse fixtures and silent sections.

## 浏览器复测 / Browser checks

用独立的测试环境操作，避免重置自己的故事存档。Use a disposable test session so a restart cannot affect your own save.

1. 完整故事先读红信箱，入户答错一次后重试，重新打开网页确认进度。Read the mailbox, retry a wrong answer and reload to check progress.
2. 快速参观用 WASD 走动，按 E 翻明信片，按 Esc 返回。打开 M，检查三张图与 20 个目的地。Walk, browse the album, return and check all 20 map stops.
3. 从侧院摸比格，去书房读信和翻相框。返回首页后确认完整故事没有被覆盖。Pet the beagle, read the letter, flip the photo and verify the original story save.
4. 分别检查节奏、冲浪和迷宫的退出、失败、重试、通关及奖励。Check exit, failure, retry, victory and rewards in all three games.
5. 从完整故事进入书房，再走到露台触发彩蛋，退出后继续走动。Reach the study and terrace in Full Story, then exit the scene and resume walking.

6. 制作室选两张示例图，星标第二张后上移，修改落款、信件和选择题，关闭背景音乐。试玩后导出，独立打开并重新导入，检查顺序、星标、文字、答案和音乐。Edit a sample with two photos, reorder the featured image and export without background music. Check the standalone game, then reopen it in Studio and compare all fields.

7. KTV 导入本地歌曲，检查片段、全曲、两档难度和偏移。直接试玩，失败后重试、通关并返回。换回《等你回家》，确认倒数三声、长按判定、乐句收尾、80 分通关和音乐恢复。Check clipping, full song, both difficulties, offset, retry, unlock and restoring the original chart.

8. 三档内置难度依次试玩、导出、重开，核对音符数和长音数。困难档长按时用另一个方向键接短音。Check counts, overlapping holds and taps, and the saved difficulty after previewing, exporting and reopening a gift.

## 在线入口 / GitHub Pages

运行 `python tools/pages.py`，在 `dist/site/` 生成双语首页、四张展示图、`.nojekyll` 以及 `play/index.html` 和 `studio/index.html`。只把这个目录内的文件放在 `gh-pages` 分支的根目录。游戏与制作室使用和离线版相同的构建函数。首页不会预先加载这两个大文件。

Run [the Pages builder](../tools/pages.py) with `python tools/pages.py`. Publish only the contents of `dist/site/` at the root of the `gh-pages` branch. The landing page links to the two standalone apps without preloading either one. For a fork, use `--repo OWNER/REPOSITORY` and update both README files to point to the new site and release.

## 离线发行包 / Offline package

1. 在独立的源码副本中运行本页顶部的测试和构建。按需运行节奏测试，按上述路线检查两个 HTML。Use a clean source copy. Run the checks above and try both pages in a desktop browser.
2. 运行 `python tools/package.py`。脚本从源码重新构建，忽略已有的 `dist/`，在 `release/` 生成带版本号的 ZIP 并打印 SHA-256。已有同名 ZIP 时停止。Run the [packager](../tools/package.py) to rebuild from source and print a SHA-256 digest. It ignores existing builds and refuses to replace an existing ZIP.
3. 解压后逐项核对 `Windbell.html`、`Studio.html`、`START-HERE.txt`、`LICENSE`、`ASSET-LICENSE.txt`。核实示例中没有自选照片或歌曲。版本号在打包脚本、[使用说明](START-HERE.txt)和[更新记录](../CHANGELOG.md)中保持一致。Extract the five files, confirm that the sample contains no personal uploads, and keep the version in the script, offline guide and changelog in sync.

发布前另查 [素材记录 / Asset notes](../ASSETS.md) 和 [贡献指南 / Contribution guide](../CONTRIBUTING.md)。
