<a id="zh"></a>

<div align="center">

# CrAnE

<p align="center"><a href="#en">English</a></p>

**三档灰，两片翼，一折线。**

<a href="https://xhugoliu.github.io/crane/"><img src="assets/CrAnE-construction.gif" width="512" height="512" alt="CrAnE 构造动画：网格与坐标渐入，两片翼面和折线依次成形，辅助标记随后退场。点击打开 HTML 交互版。"></a>

[SVG](assets/CrAnE.svg) · [1024 × 1024 PNG](assets/CrAnE.png) · [交互动画 ↗](https://xhugoliu.github.io/crane/)

</div>

## 名字里有什么

**CrAnE** 读作 *crane*，意为鹤。大写的 **C、A、E** 同时指向图像的三档灰阶：

| 字母 | 色值 | 位置 |
| :---: | :---: | --- |
| **C** | `#CCCCCC` | 远侧翼面 |
| **A** | `#AAAAAA` | 近侧翼面与折线 |
| **E** | `#EEEEEE` | 背景与留白 |

这个拼写把形象和配色放进了同一个名字，也延续了 [acex](https://github.com/xhugoliu/acex) 以灰阶字母命名图案的习惯。

## 从灰鹤到 CrAnE

<table>
  <tr>
    <td align="center"><img src="assets/background/GrusGrus.png" width="220" alt="最初的去色灰鹤头像"><br><strong>GrusGrus</strong><br>姿态与留白</td>
    <td align="center"><img src="assets/background/xhugoliu.png" width="220" alt="由五个方块构成的三色几何 X 头像"><br><strong>acex</strong><br>灰阶与秩序</td>
    <td align="center"><img src="assets/CrAnE.png" width="220" alt="定稿的 CrAnE 几何灰鹤头像"><br><strong>CrAnE</strong><br>形态与规则</td>
  </tr>
</table>

它起于一张用了多年的头像：去色处理的灰鹤（*GrusGrus*），在大面积留白中展翅飞行，带有一点水墨气息。后来，头像换成了只有三档灰阶、由五个方块构成的几何 X。

CrAnE 保留灰鹤的飞行姿态，也继承几何 X 的克制。羽毛、眼睛和喙的细节逐渐退去，留下两片翼面与一条向前伸展、向后下折的线。三角形顶点和折线控制点都落在整数网格上，构造可以用一小段话说清楚。

## 几何定义

坐标系为 **16 × 16**。左上角是 `(0,0)`，X 向右、Y 向下。按下表从上到下绘制：

| 图层 | 颜色 | 构造 |
| --- | --- | --- |
| 背景 | E | 覆盖整个画布的正方形 |
| 远侧翼面 | C | 三角形 `(6,10) → (5,4) → (10,11)` |
| 近侧翼面 | A | 三角形 `(6,10) → (12,3) → (10,11)` |
| 折线色带 | A | 上边界为 `(2,10) → (6,10) → (14,12)`，向下侧展开宽度 `0.5` |

三角形闭合填充。折线定义色带的**可见上边界**，宽度沿各线段的垂直方向量取，仅向下侧展开；端点平切，转角采用尖角连接。色带下边界由宽度规则计算，无需额外记忆坐标。

- 两片翼面与色带上边界在 **`(6,10)`** 共点，可见轮廓也在此汇合。
- 两片翼面还共用 **`(10,11)`**；C 翼因此不再有独立的右下控制点。
- 上边界先向右走 **4 格**，再向右 **8 格**、向下 **2 格**。
- 近侧翼面的下顶点 **`(10,11)`** 是斜线段的中点，其下沿与色带上边界重合。
- 近侧翼面覆盖远侧翼面的一部分；色带最后绘制。
- PNG 中每格对应 **64 像素**，色带垂直于线段的宽度对应 **32 像素**。

### 复原口令

> 十六格的 E 色方纸，以 `(6,10)` 为支点。C 翼连接 `(5,4)` 和 `(10,11)`；A 翼也连接 `(12,3)` 和 `(10,11)`。从 `(2,10)` 水平连到支点，再连到 `(14,12)`；以这条折线为上边界，向下侧铺开半格宽的 A 色带。

SVG 用整数坐标的裁剪区域保留描边的下半侧，同时容纳近侧翼面，让同色部分在内部重叠，避免抗锯齿显示时出现细缝。代码中的描边宽度为 `1`，露在翼面外的实际色带宽度为 **`0.5`**：

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
  <defs>
    <clipPath id="silhouette"><path d="M0 10L6 10L14 12L16 12L16 16L0 16ZM6 10L12 3L10 11Z"/></clipPath>
  </defs>
  <rect width="16" height="16" fill="#eee"/>
  <polygon fill="#ccc" points="6,10 5,4 10,11"/>
  <g clip-path="url(#silhouette)">
    <polygon fill="#aaa" points="6,10 12,3 10,11"/>
    <polyline fill="none" stroke="#aaa" stroke-width="1" points="2,10 6,10 14,12"/>
  </g>
</svg>
```

## 复现与校验

需要 **Node.js 22 或更新版本**，无第三方依赖，无需安装包。

```sh
npm run check  # 只读校验定稿资产
npm run build  # 从几何定义重新生成两个资产
```

`scripts/crane.mjs` 集中保存尺寸、配色、控制点和色带宽度。SVG 用裁剪表达单侧色带；PNG 从同一组控制点计算等价的色带轮廓，并按像素中心采样。三角形与色带都是实色填充，不做抗锯齿。PNG 使用三色索引调色板，实际像素严格只有 `#AAA`、`#CCC`、`#EEE`，没有透明通道。

校验会检查 SVG 构造，以及 PNG 的尺寸、调色板、数据完整性和全部像素；压缩字节的差异不会被误认为图像发生变化。SVG 在浏览器中通常会经过抗锯齿显示，因此需要严格三色像素时使用 PNG。

每次推送或提交 Pull Request 时，GitHub Actions 会校验资产并重新构建，检查生成结果是否与仓库中的定稿一致。

## 文件

```text
index.html            可独立打开的构造动画
assets/
  CrAnE.svg          矢量定稿
  CrAnE.png          1024 × 1024 三色位图定稿
  CrAnE-construction.gif  README 内嵌构造动画，640 × 640
  background/
    GrusGrus.png     最初的去色灰鹤头像
    xhugoliu.png     acex 几何 X 头像
scripts/
  crane.mjs          几何定义、生成与校验
  preview.mjs        本地动画预览服务
```

`CrAnE.svg` 与 `CrAnE.png` 是当前定稿，`CrAnE-construction.gif` 用于动画展示；`background/` 保存设计背景参考。

## 许可证

[MIT](./LICENSE)

---

<a id="en"></a>

<div align="center">

# CrAnE

<p align="center"><a href="#zh">简体中文</a></p>

**Three grays, two wings, one polyline.**

<a href="https://xhugoliu.github.io/crane/"><img src="assets/CrAnE-construction.gif" width="512" height="512" alt="CrAnE construction animation: grid and coordinates fade in, two wings and the polyline take shape, and guides fade out. Click to open the interactive HTML version."></a>

[SVG](assets/CrAnE.svg) · [1024 × 1024 PNG](assets/CrAnE.png) · [Interactive Animation ↗](https://xhugoliu.github.io/crane/)

</div>

## What's in the Name

**CrAnE** is pronounced *crane*. The uppercase letters **C, A, E** encode the three grayscale shades of the image:

| Letter | Hex | Role |
| :---: | :---: | --- |
| **C** | `#CCCCCC` | Far wing |
| **A** | `#AAAAAA` | Near wing and polyline |
| **E** | `#EEEEEE` | Background and whitespace |

This spelling weaves both the silhouette and the palette into one word, continuing the grayscale-letter naming convention from [acex](https://github.com/xhugoliu/acex).

## From Gray Crane to CrAnE

<table>
  <tr>
    <td align="center"><img src="assets/background/GrusGrus.png" width="220" alt="Original desaturated gray crane avatar"><br><strong>GrusGrus</strong><br>Posture &amp; whitespace</td>
    <td align="center"><img src="assets/background/xhugoliu.png" width="220" alt="Three-gray geometric X avatar made of five squares"><br><strong>acex</strong><br>Grayscale &amp; order</td>
    <td align="center"><img src="assets/CrAnE.png" width="220" alt="Final CrAnE geometric crane avatar"><br><strong>CrAnE</strong><br>Form &amp; rules</td>
  </tr>
</table>

It started with an avatar used for years: a desaturated gray crane (*GrusGrus*) gliding across generous whitespace with a touch of ink-wash atmosphere. Later, the avatar became a three-shade geometric X formed from five squares.

CrAnE keeps the crane's flight posture while inheriting the restraint of the geometric X. Feathers, eyes, and beak recede until only two wing planes and a line stretching forward and angling down behind remain. Every triangle vertex and polyline control point sits on an integer grid, so the entire construction fits in a short paragraph.

## Geometric Definition

The coordinate system is **16 × 16**, with `(0,0)` at the top-left, X pointing right, and Y pointing down. Layers are drawn top to bottom as follows:

| Layer | Color | Construction |
| --- | --- | --- |
| Background | E | Square covering the full canvas |
| Far wing | C | Triangle `(6,10) → (5,4) → (10,11)` |
| Near wing | A | Triangle `(6,10) → (12,3) → (10,11)` |
| Polyline ribbon | A | Top edge `(2,10) → (6,10) → (14,12)`, expanding downward by width `0.5` |

Triangles are closed and solid-filled. The polyline defines the ribbon's **visible top edge**, with width measured perpendicular to each segment and expanded strictly downward; end caps are flat (`butt`) and the bend uses a sharp miter join. The bottom edge follows from the width rule with no extra coordinates to memorize.

- Both wings and the ribbon's top edge meet at **`(6,10)`**, where the visible contours converge.
- Both wings also share **`(10,11)`**, so the C wing needs no independent lower-right control point.
- The top edge runs **4 units** right, then **8 units** right and **2 units** down.
- The near wing's lower vertex **`(10,11)`** is the midpoint of the angled segment, and its lower edge lies along the ribbon's top boundary.
- The near wing overlaps part of the far wing; the ribbon is drawn last.
- In the PNG, each grid unit equals **64 pixels**, so the ribbon's perpendicular width is **32 pixels**.

### Verbal Recipe

> Take a 16-by-16 square of shade E with `(6,10)` as the pivot. Connect the C wing to `(5,4)` and `(10,11)`, and the A wing to `(12,3)` and `(10,11)`. Run a horizontal segment from `(2,10)` to the pivot and continue to `(14,12)`; using this polyline as the upper edge, extend a half-unit ribbon of shade A downward.

The SVG uses an integer-coordinate clip path to keep the lower half of the stroke while including the near wing, overlapping same-colored shapes internally so anti-aliasing never exposes hairlines. The stroke width in markup is `1`, yielding an exposed ribbon width of **`0.5`**:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
  <defs>
    <clipPath id="silhouette"><path d="M0 10L6 10L14 12L16 12L16 16L0 16ZM6 10L12 3L10 11Z"/></clipPath>
  </defs>
  <rect width="16" height="16" fill="#eee"/>
  <polygon fill="#ccc" points="6,10 5,4 10,11"/>
  <g clip-path="url(#silhouette)">
    <polygon fill="#aaa" points="6,10 12,3 10,11"/>
    <polyline fill="none" stroke="#aaa" stroke-width="1" points="2,10 6,10 14,12"/>
  </g>
</svg>
```

## Reproduction & Verification

Requires **Node.js 22 or newer** with zero third-party dependencies and no package installation.

```sh
npm run check  # Read-only verification of finalized assets
npm run build  # Regenerate both assets from the geometric definition
```

`scripts/crane.mjs` holds the canvas size, palette, control points, and ribbon width in one place. The SVG expresses the one-sided ribbon through clipping; the PNG derives the equivalent ribbon polygon from the same control points and samples pixel centers. Triangles and ribbon are solid-filled with no anti-aliasing. The PNG uses a 3-color indexed palette whose pixels are strictly `#AAA`, `#CCC`, and `#EEE` with no alpha channel.

Verification checks the SVG structure plus the PNG's dimensions, palette, data integrity, and every pixel; compression byte differences are never mistaken for visual changes. Because browsers typically anti-alias SVGs, use the PNG whenever exact 3-color pixels are required.

On every push and Pull Request, GitHub Actions validates the assets, rebuilds them, and confirms the generated output matches the checked-in files.

## Files

```text
index.html            Standalone construction animation
assets/
  CrAnE.svg          Final vector asset
  CrAnE.png          Final 1024 × 1024 three-color raster asset
  CrAnE-construction.gif  Embedded README construction animation, 640 × 640
  background/
    GrusGrus.png     Original desaturated gray crane avatar
    xhugoliu.png     acex geometric X avatar
scripts/
  crane.mjs          Geometry definition, build, and verification
  preview.mjs        Local animation preview server
```

`CrAnE.svg` and `CrAnE.png` are the finalized assets, `CrAnE-construction.gif` is used for README previews, and `background/` preserves visual design references.

## License

[MIT](./LICENSE)
