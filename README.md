![Memory Villa · 风铃岛来信，一封可以走进去的情书](docs/images/cover.jpg)

<p align="center"><b>简体中文</b> · <a href="README.en.md">English</a>　 |　 <a href="#play">本地试玩</a> · <a href="#studio">制作礼物</a> · <a href="#tech">技术实现</a></p>

# Memory Villa · 风铃岛来信

**[在线试玩](https://bigzhaxie1022.github.io/Memory-Villa/play/)　·　[制作礼物](https://bigzhaxie1022.github.io/Memory-Villa/studio/)　·　[观看演示](https://github.com/bigzhaxie1022/Memory-Villa/releases/download/v1.0.0/Memory-Villa-Demo-v3.mp4)　·　[下载离线版](https://github.com/bigzhaxie1022/Memory-Villa/releases/download/v1.0.0/Memory-Villa-v1.0.0-offline.zip)**

推荐使用桌面版 Chrome。试玩和制作室首次打开各需加载约 39 MB。照片和音乐只在浏览器本地处理。

纪念日那天，我想送伴侣一封可以走进去的情书。我把旅行相册挂在餐桌旁，在相框背面藏了一封信，再把整栋海边别墅装进**一个可以离线打开的 HTML 文件**。

现在你也可以用**礼物制作室**把照片挂上墙，把一首歌变成节奏游戏。收礼人双击文件就能走进这栋房子，边探索边发现你留下的惊喜。

![实机片段，从推开大门到旅行墙、侧院的比格犬和星空书房](docs/images/tour.webp)

这是一个用原生 JavaScript 和 WebGL 2 开发的第一人称探索游戏。两层别墅和庭院里有 **43 项发现**、**20 张明信片**和 **3 个小游戏**。游戏和制作室均可切换中英文。

<a name="play"></a>

## 本地试玩

已有离线文件？直接用支持 WebGL 2 的桌面版 Chrome 打开即可。从源码开始时，在项目根目录运行对应命令，构建只用 Python 3.10+ 标准库。

| 我想… | 构建命令 | 双击打开 |
| --- | --- | --- |
| 去风铃岛走走 | `python build.py` | `dist/Windbell.html` |
| 制作自己的礼物 | `python build.py --studio` | `dist/Studio.html` |

**第一次来，推荐选「快速参观」**。你会站在旅行墙前，按 **E** 查看，点一张明信片，用左右方向键翻页。按 **Esc** 收起，再按 **M** 打开导览图。试试「庭院 → 侧院」摸摸比格，再去「二楼 → 渡口书房」翻看桌上的相框。

| 走动 | 转向 | 互动 | 收起 | 导览图（仅快速参观） |
| --- | --- | --- | --- | --- |
| WASD | 方向键或拖动鼠标 | E | Esc | M |

![快速参观的一楼导览图，标出旅行墙前的当前位置、朝向与六个目的地](docs/images/guide.jpg)

导览图覆盖一楼、二楼和庭院共 **20 个地点**。点击房间或右侧目录即可传送。参观时全屋开放，小游戏可以单独挑战，退出后保留原来的故事存档。

**完整故事**从小岚写给阿澈的信开始。先检查大门左边的红信箱，找到入户线索。穿过健身房上楼，再去七号码头找船票，挑战渡口迷宫。也可以去泳池冲浪，或在影音室挑战四键节奏。开场卡片和探索工具栏都能切换中英文，进度保存在当前浏览器。

<details>
<summary>再看看屋里的四个角落</summary>

<table>
<tr>
<td width="50%" valign="top"><img src="docs/images/postcards.jpg" width="100%" alt="木质群岛地图周围钉着二十张明信片"><br><b>餐厅</b>　随手点开一张明信片，就能翻完整本相册。</td>
<td width="50%" valign="top"><img src="docs/images/beagle.jpg" width="100%" alt="比格犬在绣球花旁抬头看着你"><br><b>侧院</b>　刚才隔着玻璃看见的比格，跑来找你了。</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="docs/images/reading-nook.jpg" width="100%" alt="壁炉边的酒红沙发、风铃挂旗和七号码头门牌"><br><b>阅读角</b>　挂旗上的风铃，也织进了脚下的地毯。</td>
<td width="50%" valign="top"><img src="docs/images/study.jpg" width="100%" alt="星空顶下的书桌和壁炉，落地窗外站着一个人"><br><b>渡口书房</b>　读完信，抬头看看窗外。</td>
</tr>
</table>

</details>

<a name="studio"></a>

## 改成自己的故事

打开 `Studio.html`，左侧编辑，右侧即时预览。下图用四张游戏截图做了一份礼物。留意左上角的比格犬，导出后走到餐桌旁，就能在墙上找到它。

<table>
<tr>
<td width="50%"><img src="docs/images/studio-wall.jpg" width="100%" alt="制作室预览中已添加四张照片"><br><b>制作时</b> · 选照片，标记最喜欢的一张。</td>
<td width="50%"><img src="docs/images/wall-zh.jpg" width="100%" alt="导出后在三维餐厅看到同一组照片"><br><b>打开礼物后</b> · 走到墙前按 E，翻看相册。</td>
</tr>
</table>

1. 写下称呼、纪念日和两封书房来信。改写红信箱里的欢迎语时，记得为入户题留下线索。
2. 选择最多 20 张照片，拖入或点选都可以。星标照片会出现在书桌相框和电脑上，空位保留岛上的明信片。
3. 调整入户和健身房的题目，保留钢琴曲、换成自己的 MP3 或关闭背景音乐。
4. 在 **KTV 点歌** 选择《等你回家》的难度，或导入自己的 MP3，试听后调整按键时机。
5. 点 **试玩** 走进别墅。满意后 **导出礼物**，只需保留这一份 HTML。以后从制作室点 **打开礼物** 就能接着改。

切换中英文时，示例文案随之改变，自己写的文字保持原样。导出的礼物会以当前语言打开。

> **分享前**　制作室不自动保存。照片会等比缩至最长边 1600 像素以内，导入的 MP3 会原样嵌入，包含已有标签。KTV 即使只玩片段也会包含整首歌。收到 HTML 的人可以提取照片、文字、答案和音乐。请在分享前检查内容和素材使用范围。

<a name="tech"></a>

## 技术实现

### 一首 MP3 怎样变成四键游戏

![困难谱面试听，长音和短音分两排显示](docs/images/holds-zh.jpg)

**导入自己的歌。** 制作室用 Web Audio 在本机解码 MP3。[制谱器](studio/rhythm.js)每 10 毫秒分析一次各频段新增的能量，找出起音，再按节拍一致性和最短按键间隔筛选。可选整首或精选 50 秒，轻松和标准两档分别至少间隔 670 和 440 毫秒。[游戏](src/games.js)按音频的实际播放位置判定按键，画面偶尔掉帧也不会积累计时误差。

**试试内置曲《等你回家》。** [选段脚本](tools/piano-chart.cjs)在乐句间的停顿处收尾，选段长 50.66 秒。简单有 64 个音符，中等有 97 个，其中 12 个要长按。困难在长按期间[穿插 8 个短音](content/piano-accents.json)。听到三声倒数后开始，80 分过关。

### 在影音室赢一局，隔壁的电脑会亮起来

<table>
<tr>
<td width="50%" valign="top"><img src="docs/images/locked.jpg" width="100%" alt="电脑区三块屏幕都显示锁的图案"><br>挑战前，三块屏幕都上了锁。</td>
<td width="50%" valign="top"><img src="docs/images/unlocked.jpg" width="100%" alt="同一机位，屏幕分别显示帆船、烟花与致谢"><br>通关后，回到原来的座位。</td>
</tr>
</table>

[节奏游戏](src/games.js)通关时触发 `onWin`，[故事逻辑](src/story.js)里的 `light91()` 用 Canvas 重画三张封面，[渲染器](src/scene.js)再把它们写回显示器的 WebGL 纹理。整个过程无需重载场景。

### 让画面、点击和走动对得上

| 细节 | 实现 |
| --- | --- |
| 点中倾斜的明信片 | [旅行墙绘制](src/stationery.js)和[相册交互](src/story.js)共用每张卡片的位置、尺寸和旋转角。放大查看时，HTML 按钮按相同比例覆盖在画面上。 |
| 门开到一半时能挡住人 | [移动与碰撞](src/walk.js)和[着色器](src/scene.js)按同一门轴和开合进度计算门扇的位置，碰撞范围随门一起转动。 |
| 走到哪，地图就标到哪 | [分层导览](src/guide.js)把玩家的世界坐标和朝向投到 SVG 平面图上。房间和目录共用落点，传送后仍能正常走动。 |

### 把整栋别墅装进一个文件

![游戏和制作室共用源码和素材，由 Python 分别构建，制作室在浏览器里导出单文件礼物](docs/images/build-flow.svg)

[构建脚本](build.py)按顺序拼接页面和脚本，把题库、场景包、材质索引和音频嵌入 HTML。[WebGL 2 渲染器](src/scene.js)用浏览器内置的 `DecompressionStream` 解包，还原量化和差分编码的顶点数据，并在着色器中采样三维环境光遮蔽纹理。

当前版本的四个场景包解压后共 **110.54 MB**，gzip 压缩后共 **25.20 MB**，体积减少约 **77%**。计入 Base64 编码开销、音频和其余页面内容，最终单文件为 **39.12 MB**。这里按 1 MB = 1,000,000 字节计算。

**重新打开礼物时会发生什么？** [制作室](studio/studio.js)只读取礼物里标记为 `villa-gift` 的 JSON，校验照片、文案、题目和音频，再用制作室自带的游戏代码生成新的 HTML。旧礼物里的脚本不会被复制到新文件里。

## 开发与测试

在项目根目录运行 `python -m unittest discover -s tests`，检查题库、场景索引、单文件打包与文档链接。测试不会覆盖 `dist/`。另可用 Node.js 运行 `node tests/rhythm.test.cjs`，检查不同节拍间隔和静音片段的制谱结果。

[离线版使用说明](docs/START-HERE.txt) · [开发与浏览器复测](docs/DEVELOPMENT.md) · [贡献指南](CONTRIBUTING.md) · [更新记录](CHANGELOG.md)

## 许可与素材

程序代码采用 [MIT 许可](LICENSE)。模型、贴图、音频和展示图适用单独的[素材使用条款](ASSET-LICENSE.txt)。允许个人非商业使用和修改，分享完整游戏或礼物时请保留 **Memory Villa contributors** 署名。单独分发素材或将素材用于商业用途需另行取得同意。

部分建筑和家具使用 AI 辅助制作。制作过程、素材来源和离线文件的分享说明见[素材记录](ASSETS.md)。
