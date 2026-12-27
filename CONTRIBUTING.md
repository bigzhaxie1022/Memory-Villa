# 参与开发 / Contributing

欢迎改进中英文文案、键盘操作、无障碍体验、小游戏与渲染性能。请先用公开示例复现问题。反馈时写明浏览器版本、操作系统、游戏模式、操作步骤、预期和实际结果。请勿附上私人礼物、存档、真实照片或完整歌曲。

Feedback and patches are welcome, especially for translations, keyboard navigation, accessibility, games and rendering. Reproduce issues with the sample. Include your browser version, OS, mode, steps, expected behavior and actual result. Keep personal gifts, saves, photos and recordings out of reports.

## 本地检查 / Local checks

在项目根目录使用 Python 3.10 或更高版本。构建只用标准库。  
Run these commands from the project root with Python 3.10 or later. The build uses only the standard library.

```sh
python -m unittest discover -s tests
python build.py
python build.py --studio
```

- 打开 `dist/Windbell.html` 和 `dist/Studio.html`。用桌面 Chrome 检查受影响的流程，在中文和英文下各试一次。具体路线见[开发说明](docs/DEVELOPMENT.md)。
- 如果改动了节奏分析，另运行 `node tests/rhythm.test.cjs`。测试使用合成脉冲，无需音乐文件。
- 仅提交源码、对应测试与必要文档。在改动说明中列出验证步骤和已知限制。请保留现有署名。新增素材需说明来源和许可。

Open both HTML files in desktop Chrome and exercise the changed paths in both languages. Follow the [browser checklist](docs/DEVELOPMENT.md). For rhythm analysis changes, also run `node tests/rhythm.test.cjs` with Node.js. It uses synthetic pulses.

Include relevant source changes, tests and documentation. Describe what you verified and any limitations. Leave out generated builds, exports and browser data. Preserve credits and document the source and permissions for new assets.

[代码许可 / Code](LICENSE) · [素材条款 / Asset terms](ASSET-LICENSE.txt) · [素材记录 / Credits](ASSETS.md)
