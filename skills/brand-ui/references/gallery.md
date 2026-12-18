# 离线画廊

多组设计稿没有统一入口时，用随附的 Python 3.9+ 标准库脚本生成 `review.html`。它只展示和链接已产出的文件。单独的一张图或已经包含完整预览的项目可直接交付。

在本轮交付目录根部按实际文件写 `review.json`。下面是格式示例，标题和项目用词应与当前项目一致。要并排比较，请把一对日夜图放在同一组，先白天后黑色。大批图用分组控制查看顺序。

```json
{
  "title": "栖时 · 品牌与界面",
  "description": "从计时到提交工时",
  "lang": "zh-CN",
  "sections": [
    {"title":"品牌", "items":[{"label":"组合标","file":"brand/lockup.svg"}]},
    {"title":"计时页", "items":[
      {"label":"白天","file":"ui/day.png"},
      {"label":"黑色","file":"ui/night.png"}
    ]},
    {"title":"动效", "items":[
      {"label":"录入反馈","file":"motion/entry.mp4"},
      {"label":"交互稿","file":"demo/index.html"}
    ]}
  ]
}
```

用实际 Skill 目录替换 `SKILL_DIR`，在交付目录执行：

```sh
python3 "SKILL_DIR/scripts/build_review.py" review.json
```

只接受目录内的相对路径。支持常见图片、MP4、WebM，以及 HTML、PDF、ZIP、JSON、CSS、Markdown、TXT、FIG、RIV、Lottie 文件链接。不要把准备生成且包含画廊本身的最终压缩包放进清单。确认原有 review.html 是本次脚本生成的可更新稿件后才附加 `--replace`，否则新开版本。脚本会检查缺失和空文件，仍需打开页面核对素材实际显示、视频能否播放、链接及主题配对。
