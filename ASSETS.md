# Memory Villa · 素材与署名 / Assets and credits

**项目署名 / Credit**　Memory Villa contributors

[MIT 许可](LICENSE)适用于程序代码。项目提供的模型、贴图、音频和展示图另见[素材使用条款](ASSET-LICENSE.txt)。个人可以出于非商业目的使用和修改这些素材，分享完整游戏或礼物时请保留署名。单独分发素材或将素材用于商业用途需另行取得同意。

The [MIT License](LICENSE) covers the program code. The [asset terms](ASSET-LICENSE.txt) cover the supplied models, textures, audio and screenshots. You may use and modify these assets for personal, non-commercial purposes and share complete games or gifts with credit. Separate asset distribution or commercial use of the assets requires separate permission.

## 随项目提供的内容 / Included materials

| 类别 | 制作与来源 | 所在位置 |
| --- | --- | --- |
| 建筑与家具 | 使用 AI 辅助制作。部分造型参考社交媒体上的建模图像，按图还原后做了风格化调整。场景以压缩几何、材质索引和光照数据提供。 | [场景包](assets/) · [建筑与通行](src/walk.js) |
| 角色和比格犬 | 在程序中用几何体构建和驱动动画。 | [场景渲染](src/scene.js) |
| 家具与织物贴图 | 包括模型内嵌图案、程序绘图和独立图稿。花环地毯、雪山羊群床毯和小相框山景由作者绘制或单独用 AI 生成。 | [贴图清单](#textures) |
| 旅行墙、书房和地图 | 旅行墙、明信片和信纸通过 Canvas 绘制。渡口书房使用航线长毯、门徽和灯塔画。楼层导览使用 SVG。 | [旅行墙](src/stationery.js) · [渡口](src/harbor.js) · [灯塔画](src/art.js) · [导览](src/guide.js) |
| 背景音乐 | 《等你回家》是项目制作阶段生成的钢琴配乐。 | [piano.mp3](assets/piano.mp3) |
| KTV 与听力题 | 默认挑战与环境音乐共用《等你回家》录音。中等谱面来自原曲分析，简单档减少音符，困难档补入长按期间的短音。听力题的三声铃响在构建时合成一段 WAV。自选歌曲由用户导入。 | [中等谱面](content/piano-chart.json) · [困难加键](content/piano-accents.json) · [构建](build.py) · [自动制谱](studio/rhythm.js) |
| 展示图 | 游戏、制作室和示例礼物的截图及实机动图。部分图片调整了标题排版或隐藏界面。构建流程图为项目绘制。 | [展示图目录](docs/images/) · [构建流程图](docs/images/build-flow.svg) |
| 示例内容与字体 | 小岚和阿澈的风铃岛故事使用示例日期和插画。字体调用本机楷体、宋体及系统后备字体，项目未打包字体文件。 | [示例文案](content/gift.json) · [题库](content/questions.json) |

The villa and furniture were made with AI assistance. Some designs were reconstructed from modeling images found on social media and then stylized. Textures include model imports, procedural artwork and separate illustrations. The default piano recording was produced for this project. The built-in game uses an excerpt of the same track. Easy thins the Medium chart and Hard adds taps during holds. The build synthesizes one WAV containing three chimes for the listening puzzle. Screenshots and the animated tour show the game, Studio and a sample gift. The build diagram was drawn for this project. The sample story uses illustrations and system fonts.

<a name="textures"></a>

## 场景贴图清单 / Texture inventory

| 场景包 / Bundle | 模型内嵌 / Imported | 程序绘制 / Procedural | 图稿裁切 / Cropped | 合计 / Total |
| --- | ---: | ---: | ---: | ---: |
| house | 180 | 0 | 0 | 180 |
| interior | 83 | 7 | 0 | 90 |
| garden | 0 | 0 | 0 | 0 |
| decor | 0 | 5 | 2 | 7 |
| 合计 / Total | 263 | 12 | 2 | 277 |

按包内非空图片的存储位置计数，共 272 个 WebP、3 个 PNG 和 2 个 JPEG。同一图案可能出现在多个位置。263 个模型内嵌数据块对应 47 个带贴图的 GLB 源文件。材质 40002 和 40072 使用裁切图稿，材质 10209 的山景已计入模型内嵌图。运行时绘制的图案另计。

Counts refer to nonempty image blocks in the four bundles. They include repeated images and exclude artwork drawn at runtime.

## 导出与分享 / Exporting and sharing

示例游戏、制作室和导出的礼物都提供「署名与许可」入口。保留该入口即可随文件传递署名和两份许可说明。

制作室会把所选照片、信件、答案和音频嵌入导出的 HTML。即便 KTV 只播放一个片段，也会包含完整 MP3 及其标签。收到文件的人可以提取这些内容。请在分享前核对个人信息和自选内容的使用权限。

The game, Studio and exported gifts include a **Credits** section with both notices. Keep it when sharing. Gifts contain the selected photos, letters, answers and audio. Even a short KTV challenge embeds the complete MP3 with its tags. Recipients can extract these contents. Check privacy and permissions before sharing.
