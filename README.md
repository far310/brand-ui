![brand-ui · 森页与刻页的界面示例](examples/cover.png)

# brand-ui

给 Codex 一段项目简介，做出一套可以对比、操作和继续修改的品牌与产品界面。已有品牌也可以只做一部分，比如沿用标志设计深色界面，或让角色参与一次收藏操作。

**A Codex skill for turning a product brief into a visual identity, light and dark interfaces, and interactive prototypes.**

[安装](#安装) · [案例一 · 森页](#森页) · [案例二 · 刻页](#刻页) · [离线画廊](#离线画廊) · [Skill 源码](skills/brand-ui/SKILL.md)

## 安装

在 Codex 中使用已安装的 `$skill-installer`，发送下面这句话。

```text
$skill-installer 请从 https://github.com/far310/brand-ui/tree/main/skills/brand-ui 安装 brand-ui。
```

也可以[下载仓库](https://github.com/far310/brand-ui/archive/refs/heads/main.zip)，将其中的 [skills/brand-ui](skills/brand-ui) 目录放进 `~/.codex/skills/`。如有同名的本地版本，请先比较差异并保留自己的修改。重启 Codex 后，在项目中输入 `$brand-ui`。

## 第一次使用

```text
$brand-ui 为一款社区陶艺工作室的预约工具做品牌和 UI。
用户想在手机上选课程、看余位、预约和改期。
先用同一门课程对比三个视觉方向，再选一套完成日夜界面，
演示预约成功和满员候补，给我可编辑素材。只做设计稿，保留现有页面。
```

| 你的需求 | 可以这样补充 |
| --- | --- |
| 先确定方向 | 同一份内容做三种构图，比较标志在 24 px 下的可读性。 |
| 已有品牌 | 保留品牌名和主标志，只补深色模式、图标选中态和空状态。 |
| 想看真实操作 | 做出可以点击的预约流程。选定的时间要和成功页一致，允许改选。 |
| 需要角色 | 给角色一个与业务相关的动作。先看静态造型，再看完成任务的过程。 |

默认把设计稿放在独立目录。具体能导出的格式取决于运行环境和可用工具。下方两个原创示例聚焦不同的设计问题，均可在本地浏览器运行，演示数据只保留到刷新页面。

## 森页

**移动端自然观察日志**。把书页和叶片合成一个标志。蜗牛小苔的触角、壳纹和叶帽在昼夜场景中保持一致，夜晚通过月色、树影和萤光表现。

```text
$brand-ui 为自然观察日志「森页」设计一屏移动端原型。
画一个戴叶帽的蜗牛向导，做日景和夜景。收藏一条观察后，
更新本周观察天数，允许撤销。主按钮不能被角色遮挡。
```

| 白天 | 夜晚 | 收藏后 |
| :---: | :---: | :---: |
| ![白天的观察卡](examples/leafnote/day.png) | ![夜晚的观察卡](examples/leafnote/night.png) | ![已收录并点亮第五天](examples/leafnote/saved.png) |

打开 `examples/leafnote/index.html`，切换夜晚，点击「收进我的图鉴」。观察次数从 4 天更新到 5 天，撤销后恢复。启用减少动态效果时，角色保持静止，收藏反馈仍可见。

[交互源码](examples/leafnote/index.html) · [标志](examples/leafnote/mark.svg) · [角色与场景 SVG](examples/leafnote/forest.svg) · [双主题变量](examples/leafnote/theme.css)

## 刻页

**自由职业者的桌面工时工具**。把纸张折角和沙漏结合成图标。计时卡使用荧光绿，刻度呼应计时主题。数字采用等宽排版，记录列表保持低对比度分隔。

```text
$brand-ui 为「刻页」做一套桌面工时界面。用同一组记录比较浅色和深色。
可以继续、暂停、保存一条工时，保存后重置计时器并同步更新本周合计和柱形图。
支持筛选设计与沟通两类记录。
```

| 浅色 | 深色 |
| :---: | :---: |
| ![浅色工时界面](examples/foldtime/day.png) | ![深色工时界面](examples/foldtime/night.png) |

打开 `examples/foldtime/index.html`，直接保存预置的 42 分 16 秒，周合计从 18 小时 30 分变成 19 小时 12 分。列表保留秒数，计时器归零后不能重复提交。

[交互源码](examples/foldtime/index.html) · [标志](examples/foldtime/mark.svg) · [双主题变量](examples/foldtime/theme.css) · [保存后的界面](examples/foldtime/saved.png)

## 离线画廊

下载仓库后直接打开 [examples/review.html](examples/review.html)，即可对比两组界面并进入原型。GitHub 文件页可查看源码和图片。两个案例均使用本地 SVG 和系统字体，无需构建。

制作自己的画廊时，参考 [review.json](examples/review.json) 将素材路径写成相对清单位置的路径。在仓库根目录运行下列命令，使用 Python 3.9 或更高版本。

```sh
python3 skills/brand-ui/scripts/build_review.py examples/review.json --replace
```

`--replace` 会更新同一目录里的 `review.html`。首次生成时可省略这个选项。脚本会检查路径、格式和文件是否存在。

## 进一步阅读

[品牌与角色](skills/brand-ui/references/identity.md) · [界面与双主题](skills/brand-ui/references/interface.md) · [动效与交付](skills/brand-ui/references/delivery.md) · [画廊清单](skills/brand-ui/references/gallery.md)

[MIT License](LICENSE)
