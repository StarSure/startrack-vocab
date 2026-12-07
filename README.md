# 星轨自习室

面向时代少年团粉丝的英语词汇练习网页。切换成员配色、练习英文单词、用学习进度解锁《夜班车来信》。

## 打开

- [在线体验](https://starsure.github.io/startrack-vocab/)
- 下载或克隆整个仓库，双击 `index.html`，并将 `assets/` 和其他文件保留在原位置。无需安装依赖。直接打开本地文件时，学习存档取决于浏览器的文件访问设置。
- 如需在固定的本机地址学习和保存进度，可在项目目录运行 `python3 -m http.server 8080 --bind 127.0.0.1`，然后打开 `http://127.0.0.1:8080/`。每次用同一个浏览器和地址打开。

## 玩法

- 七种成员主题。成员姓名用于主题选择，配色为项目原创设计。
- 首版内置 35 个词，答题后显示中文释义及双语例句。答对一个此前未答对的单词，进度加一。
- 第 1 至 7 章分别在答对 3、6、9、12、15、18、21 个不同的词后解锁。
- 主题和进度保存在当前浏览器。从另一个浏览器或部署地址打开时会使用独立存档。

## 运行截图

### 成员主题

![星轨自习室首页，已选中宋亚轩主题](docs/screenshots/home.png)

### 词汇练习

![词汇题答对后的双语例句与解锁状态](docs/screenshots/practice.png)

### 剧情阅读

![答对三个不同的词后打开第一章「没有寄出的车票」](docs/screenshots/story.png)

## 素材

页面、题目编排、双语例句和《夜班车来信》为本项目原创制作。人物姓名用于非官方粉丝学习主题，故事人物为虚构角色。站点不含艺人肖像、音乐或第三方品牌图形。

[车窗场景图](assets/night-train.webp)使用内置 ImageGen 生成。

<details>
<summary>场景图提示词</summary>

> Create an original wide 3:2 landscape hero illustration for a premium Chinese English-vocabulary study website called 星轨自习室. This is artwork only, do not put any text in it. Editorial, subtly textured, beautifully art-directed cinematic illustration that could be a still from an original coming-of-age film: a quiet unoccupied study desk immediately in front of a large curved train-carriage window at blue hour, open blank cream notebook with a barely-visible pencil, rich twilight blue and lavender sky with 3–5 tiny stars, warm amber reading lamp at the far right, soft washes of dusk over distant low hills outside. Nostalgic but clean, depth and handmade painterly grain, beautiful broad shapes. Frame the rounded window centered horizontally, artwork fills image to all edges. Darker violet-navy borders, dreamy lavender and warm tangerine lamp, cinematic light, no people, no letters, no UI, no logos or brand references, no collages. This is the background artwork, not a website mockup.

</details>
