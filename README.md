<a id="zh"></a>

<h1 align="center">CrAnE</h1>

<p align="center">
  <strong>三档灰，两片翼，一折线</strong>——纯尺规作图构造的几何灰鹤徽标<br />
  <sub><code>#CCCCCC</code> / <code>#AAAAAA</code> / <code>#EEEEEE</code> · 尺规几何定义 · SVG / PNG 生成 · 在线交互构造动画</sub>
</p>

<p align="center">
  <strong>简体中文</strong> · <a href="#en">English</a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <code>Geometry</code> · <code>SVG</code> · <code>HTML</code> · <code>MIT</code>
</p>

---

<div align="center">

<a href="https://xhugoliu.github.io/crane/"><img src="assets/CrAnE-construction.gif" width="512" height="512" alt="CrAnE 尺规构造动画：内切圆、60° 十字线与同心圆渐入，交点、翼面与折线依次成形，尺规辅助线随后退场。点击打开 HTML 交互版。"></a>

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

## 从灰鹤到尺规 CrAnE

<table>
  <tr>
    <td align="center" valign="top" width="50%"><img src="assets/background/GrusGrus.png" width="220" alt="最初的去色灰鹤头像"><br><strong>GrusGrus</strong><br>姿态与留白</td>
    <td align="center" valign="top" width="50%"><img src="assets/background/xhugoliu.png" width="220" alt="由五个方块构成的三色几何 X 头像"><br><strong>acex</strong><br>灰阶与秩序</td>
  </tr>
  <tr>
    <td align="center" valign="top" width="50%"><img src="assets/background/CrAnE-grid.png" width="220" alt="初版 16×16 整数网格 CrAnE 头像"><br><strong>CrAnE (16×16)</strong><br>网格与初形</td>
    <td align="center" valign="top" width="50%"><img src="assets/CrAnE.png" width="220" alt="终稿纯尺规作图 CrAnE 头像"><br><strong>CrAnE</strong><br>尺规与重心</td>
  </tr>
</table>

它起于一张用了多年的头像：去色处理的灰鹤（*GrusGrus*），在大面积留白中展翅飞行，带有一点水墨气息。后来，头像换成了只有三档灰阶、由五个方块构成的几何 X。

初版 CrAnE 保留了灰鹤的飞行姿态与几何 X 的克制，落在 `16 × 16` 的整数网格上（存档于 [`assets/background/CrAnE-grid.png`](assets/background/CrAnE-grid.png)）：以 `(6,10)` 为支点，用六个整数锚点确立了"三档灰，两片翼，一折线"的整体形态。但这套网格版留有两个微小的遗憾：一是 `16 × 16` 里的六组坐标（包含多组两位数）难以轻松记住；二是水平包络 `[2, 14]` 在方形头像里左右对称，但裁成圆形头像后，近侧翼面偏重、尾端又斜探进右下角（距圆心达半径的 `92.4%`），绕中心慢转时能看到明显的偏心摆动（视觉质心偏心半径约 `5.6%`）。

尝试将网格压缩到 `8 × 8`、`10 × 10` 或 `12 × 12` 后发现，粗网格很难在不破坏 `1:4` 缓斜率与两翼层次的前提下同时做 `3%` 级别的光学居中。于是换了思路——彻底放弃网格，反推初版图形本身的欧氏几何特征，意外挖出了几处原本藏在坐标底下的巧合：

- 近侧翼面 `△PMN` 在共享底点 `M` 处本来就是精确的 `90°` 直角，且 `MN = PT = 2 · PM`（严格的 `1:2` 直角三角形）；
- 远翼尖 `F` 的张角 `∠PFN = 88.7°`，几乎落在以 `PN` 为直径的泰勒斯圆上；
- 以 `PM` 为底所建正方形的中心 `(8.5, 8.5)`，既是尾端 `T` 与近翼尖 `N` 的等距直角中心（`OT = ON`、`∠TON = 90°`），又恰恰贴近整只鹤的视觉重心。

把那个中心直接重合到画布圆心 `O`，便得到了终稿的**纯尺规作图法**：无需坐标系、无需量角器，仅靠内切圆、一条 `60°` 十字线与两个同心圆即可五步成图。既保住了初版舒展克制的姿态，又将圆形旋转的视觉偏心半径从 `5.6%` 压到了 **`0.8%`**，方圆头像都能稳稳立住。

## 尺规定义

取边长为 `2R` 的正方形画布，中心为 **`O`**，内切圆为 **`⊙(O, R)`**。按以下五步纯尺规作图：

1. **一圆与 `60°` 十字线**：作画布内切圆 `⊙(O, R)`；以圆规半径 `R` 截出 11 点—5 点方向的 `60°` 直径 `ℓ₁`，再过 `O` 作其垂线 `ℓ₂`（2 点—8 点方向）。
2. **两个同心圆定出 `P、M、F`**：作 `⊙(O, R)` 内接正方形的内切圆（半径 **`r₁ = R / √2`**）及其半径对折圆（**`r₂ = r₁ / 2`**）：
   - `ℓ₁` 在左上（11 点）交 `r₁` 得 **远翼尖 `F`**，在右下（5 点）交 `r₂` 得 **共享底点 `M`**；
   - `ℓ₂` 在左下（8 点）交 `r₂` 得 **支点 `P`**。
3. **三等长折线 `H — P — M — T`**：延长 `PM` 一倍（`MT = PM = R / 2`）得 **尾端 `T`**；过 `P` 向左作水平线，截取 `PH = PM`（`= R / 2`）得 **喙端 `H`**。
4. **垂线与挥弧定出近翼尖 `N`**：过 `M` 向上作 `PT` 的垂线，再以画布圆心 `O` 为圆心、从 `T` 向上挥弧交垂线，得 **近翼尖 `N`**（天然满足 `OT = ON`、`∠TON = 90°` 与 `MN = PT = R`）。
5. **铺色与单侧色带**：按下表从底到顶绘制：

| 图层 | 颜色 | 构造 |
| --- | --- | --- |
| 背景 | E | 覆盖整个画布的正方形 |
| 远侧翼面 | C | 三角形 `△PFM` |
| 近侧翼面 | A | 三角形 `△PNM` |
| 折线色带 | A | 上边界为 `H → P → T`，仅向下侧垂直展开宽度 `R / 16` |

三角形闭合填充。折线定义色带的**可见上边界**，宽度为半径 `R` 连续四次对折（`R / 16`），沿各线段垂直方向仅向下侧展开；端点平切，转角采用尖角连接。

这套尺规结构同时自带几项精确闭合的几何性质：

- `△OPM` 是等腰直角三角形，`PM` 天然长 **`R / 2`**、水平向下倾角天然为 **`15°`**，全程无需量角或平分角。
- **`F、O、M` 三点共线**（远翼后沿直穿画布中心 `O`），且 `OF = 2 · OM`。
- **`P、M、N、F` 四点精确共圆**（以 `PN` 为直径的泰勒斯圆）：`△PMN` 为 `1:2` 直角三角形（`∠PMN = 90°`），`△PFN` 为 `45°` 等腰直角三角形（`∠PFN = 90°`）。
- **`OT = ON = PF = FN = √(5/8) R`** 且 **`∠TON = 90°`**，外延极点均匀围抱圆心 `O`。
- 在 `1024 × 1024` PNG 中，内切圆半径 `R = 512` 像素，三段折线 `HP = PM = MT = 256` 像素，`PT = MN = 512` 像素，色带垂直宽度仍恰好是 **`32` 像素**。

### 复原口令

> 取一张 E 色方纸，作内切圆 `R` 及 11 点—5 点的 `60°` 十字直径，再套内接正方形的内切圆 `r₁` 及其半圆 `r₂`。十字线在 `r₁` 左上交得 `F`，在 `r₂` 左下与右下交得支点 `P` 与底点 `M`。延长 `PM` 一倍至 `T`，过 `P` 向左水平截等长至 `H`；过 `M` 向上作 `PT` 的垂线，再以圆心 `O` 从 `T` 向上挥弧交垂线至 `N`。C 色填 `△PFM`，A 色填 `△PNM`，再以 `H → P → T` 为上边界，向下侧铺开 `R / 16` 宽的 A 色带。

SVG 以画布中心为原点、内切圆半径为单位 `1`（`viewBox="-1 -1 2 2"`），并用裁剪区域保留描边的下半侧同时容纳近侧翼面，让同色部分在内部重叠，避免抗锯齿显示时出现细缝。代码中的描边宽度为 `0.125`（`R / 8`），露在翼面外的实际色带宽度为 **`0.0625`**（`R / 16`）：

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 2 2">
  <defs>
    <clipPath id="silhouette"><path d="M-1 0.1768L-0.3062 0.1768L0.6597 0.4356L1 0.4356L1 1L-1 1ZM-0.3062 0.1768L0.4356 -0.6597L0.1768 0.3062Z"/></clipPath>
  </defs>
  <rect x="-1" y="-1" width="2" height="2" fill="#eee"/>
  <polygon fill="#ccc" points="-0.3062,0.1768 -0.3536,-0.6124 0.1768,0.3062"/>
  <g clip-path="url(#silhouette)">
    <polygon fill="#aaa" points="-0.3062,0.1768 0.4356,-0.6597 0.1768,0.3062"/>
    <polyline fill="none" stroke="#aaa" stroke-width="0.125" points="-0.8062,0.1768 -0.3062,0.1768 0.6597,0.4356"/>
  </g>
</svg>
```

## 复现与校验

需要 **Node.js 22 或更新版本**，无第三方依赖，无需安装包。

```sh
npm run check  # 只读校验尺规不变量与定稿资产
npm run build  # 从尺规定义重新生成两个资产
```

`scripts/crane.mjs` 直接以尺规关系推导所有顶点与色带轮廓。SVG 用裁剪表达单侧色带；PNG 从同一组精确浮点几何计算等价的色带多边形，并按像素中心采样。三角形与色带都是实色填充，不做抗锯齿。PNG 使用三色索引调色板，实际像素严格只有 `#AAA`、`#CCC`、`#EEE`，没有透明通道。

校验会检查全部尺规几何不变量（三等长、`90°` 正交、共线与共圆关系）、SVG 构造，以及 PNG 的尺寸、调色板、数据完整性和全部像素；压缩字节的差异不会被误认为图像发生变化。SVG 在浏览器中通常会经过抗锯齿显示，因此需要严格三色像素时使用 PNG。

每次推送或提交 Pull Request 时，GitHub Actions 会校验资产并重新构建，检查生成结果是否与仓库中的定稿一致。

## 文件

```text
index.html            可独立打开的尺规构造动画
assets/
  CrAnE.svg          矢量定稿
  CrAnE.png          1024 × 1024 三色位图定稿
  CrAnE-construction.gif  README 内嵌构造动画，640 × 640
  background/
    GrusGrus.png     最初的去色灰鹤头像
    xhugoliu.png     acex 几何 X 头像
    CrAnE-grid.png   初版 16 × 16 网格定稿
scripts/
  crane.mjs          尺规定义、生成与校验
  preview.mjs        本地动画预览服务
```

`CrAnE.svg` 与 `CrAnE.png` 是当前定稿，`CrAnE-construction.gif` 用于动画展示；`background/` 保存设计演进脉络。

## 许可证

[MIT](./LICENSE)

---

<a id="en"></a>

<h1 align="center">CrAnE</h1>

<p align="center">
  <strong>Three grays, two wings, one polyline</strong> — a geometric crane emblem built purely with compass and straightedge<br />
  <sub><code>#CCCCCC</code> / <code>#AAAAAA</code> / <code>#EEEEEE</code> · Exact Euclidean Definition · SVG &amp; PNG Assets · Interactive Animation</sub>
</p>

<p align="center">
  <a href="#zh">简体中文</a> · <strong>English</strong>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <code>Geometry</code> · <code>SVG</code> · <code>HTML</code> · <code>MIT</code>
</p>

---

<div align="center">

<a href="https://xhugoliu.github.io/crane/"><img src="assets/CrAnE-construction.gif" width="512" height="512" alt="CrAnE compass-and-straightedge construction animation: the inscribed circle, 60° axes, and concentric circles appear; intersections, two wings, and the polyline take shape; construction guides then fade away. Click to open the interactive HTML version."></a>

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

## From Gray Crane to Compass-and-Straightedge CrAnE

<table>
  <tr>
    <td align="center" valign="top" width="50%"><img src="assets/background/GrusGrus.png" width="220" alt="Original desaturated gray crane avatar"><br><strong>GrusGrus</strong><br>Posture &amp; whitespace</td>
    <td align="center" valign="top" width="50%"><img src="assets/background/xhugoliu.png" width="220" alt="Three-gray geometric X avatar made of five squares"><br><strong>acex</strong><br>Grayscale &amp; order</td>
  </tr>
  <tr>
    <td align="center" valign="top" width="50%"><img src="assets/background/CrAnE-grid.png" width="220" alt="Initial 16×16 integer-grid CrAnE avatar"><br><strong>CrAnE (16×16)</strong><br>Grid &amp; silhouette</td>
    <td align="center" valign="top" width="50%"><img src="assets/CrAnE.png" width="220" alt="Final compass-and-straightedge CrAnE avatar"><br><strong>CrAnE</strong><br>Compass &amp; balance</td>
  </tr>
</table>

It started with an avatar used for years: a desaturated gray crane (*GrusGrus*) gliding across generous whitespace with a touch of ink-wash atmosphere. Later, the avatar became a three-shade geometric X formed from five squares.

The first geometric CrAnE kept the crane's flight posture and the restraint of the geometric X on a `16 × 16` integer grid (archived at [`assets/background/CrAnE-grid.png`](assets/background/CrAnE-grid.png)): pivoted at `(6,10)`, six integer anchors defined the "three grays, two wings, one polyline" silhouette. Yet two subtle imperfections remained: six coordinate pairs spanning two-digit integers were still too cumbersome to recite from memory, and while the horizontal span `[2, 14]` sat symmetrically in a square avatar, a circular crop exposed a slight rightward shift—the heavier near wing pulled visual mass right, and the angled tail pushed down into the lower-right arc (`92.4%` of the radius), producing a noticeable `5.6%` eccentric wobble when slowly rotated around the center.

Compressing the grid to `8 × 8`, `10 × 10`, or `12 × 12` hit a hard trade-off: coarser integer grids could not make a `3%` optical centering shift without compromising the calm `1:4` tail slope or wing hierarchy. Stepping back from grids altogether and inspecting the Euclidean structure hidden inside the `16 × 16` silhouette revealed a remarkable coincidence:

- The near wing `△PMN` was already an exact `1:2` right triangle (`∠PMN = 90°`, `MN = PT = 2 · PM`).
- The far wingtip `F` subtended `∠PFN = 88.7°`, sitting almost directly on the Thales circle with diameter `PN`.
- The center `(8.5, 8.5)` of the square erected on `PM` was both the equidistant right-angle center of `T` and `N` (`OT = ON`, `∠TON = 90°`) and almost the exact optical center of mass of the crane.

Aligning that center with the canvas center `O` yields the final **pure compass-and-straightedge construction**: zero coordinates, zero protractor, five clean steps from a circle, a `60°` cross, and two concentric circles. It preserves the poise of the original silhouette while shrinking rotational optical eccentricity from `5.6%` down to **`0.8%`**, balancing cleanly in both square and circular avatars.

## Compass-and-Straightedge Definition

Take a square canvas of side `2R`, centered at **`O`**, with inscribed circle **`⊙(O, R)`**. Construct the crane in five Euclidean steps:

1. **Inscribed circle & `60°` cross**: Draw `⊙(O, R)`. Step off radius `R` with a compass to obtain the `60°` diameter `ℓ₁` (11–5 o'clock) and construct its perpendicular `ℓ₂` through `O` (2–8 o'clock).
2. **Two concentric circles for `P, M, F`**: Draw the incircle of the inscribed square (radius **`r₁ = R / √2`**) and its half-radius circle (**`r₂ = r₁ / 2`**):
   - `ℓ₁` meets `r₁` at upper-left (11 o'clock) to give the **far wingtip `F`**, and meets `r₂` at lower-right (5 o'clock) to give the **shared lower vertex `M`**;
   - `ℓ₂` meets `r₂` at lower-left (8 o'clock) to give the **pivot `P`**.
3. **Three equal segments `H — P — M — T`**: Extend `PM` by its own length (`MT = PM = R / 2`) to obtain the **tail end `T`**; draw horizontally left from `P` by `PH = PM` (`= R / 2`) to obtain the **beak end `H`**.
4. **Perpendicular & arc for near wingtip `N`**: Erect the perpendicular to `PT` upward at `M`, then swing an arc centered at `O` from `T` upward to meet that perpendicular, yielding the **near wingtip `N`** (automatically giving `OT = ON`, `∠TON = 90°`, and `MN = PT = R`).
5. **Fills & one-sided ribbon**: Draw layers from back to front:

| Layer | Color | Construction |
| --- | --- | --- |
| Background | E | Square covering the full canvas |
| Far wing | C | Triangle `△PFM` |
| Near wing | A | Triangle `△PNM` |
| Polyline ribbon | A | Top edge `H → P → T`, expanding strictly downward by width `R / 16` |

Triangles are closed and solid-filled. The polyline defines the ribbon's **visible top edge**, with width obtained by bisecting `R` four times (`R / 16`), measured perpendicular to each segment and expanded strictly downward; end caps are flat (`butt`) and the bend uses a sharp miter join.

Several exact Euclidean invariants fall out automatically:

- `△OPM` is an isosceles right triangle, so `PM` has exact length **`R / 2`** and slopes **`15°`** downward without ever measuring or bisecting an angle.
- **`F, O, M` are collinear** (the far wing's trailing edge runs straight through canvas center `O`) with `OF = 2 · OM`.
- **`P, M, N, F` are concyclic** on the Thales circle with diameter `PN`: `△PMN` is a `1:2` right triangle (`∠PMN = 90°`) and `△PFN` is a `45°` isosceles right triangle (`∠PFN = 90°`).
- **`OT = ON = PF = FN = √(5/8) R`** with **`∠TON = 90°`**, framing the outer extremities evenly around `O`.
- In the `1024 × 1024` PNG, `R = 512 px`, each polyline segment `HP = PM = MT = 256 px`, `PT = MN = 512 px`, and the ribbon's perpendicular width remains an exact **`32 px`**.

### Verbal Recipe

> Take a square of shade E, draw its inscribed circle `R` with a `60°` perpendicular cross (11–5 and 2–8 o'clock), then draw the incircle `r₁` of its inscribed square and the half-circle `r₂`. The cross meets `r₁` upper-left at `F`, and meets `r₂` lower-left and lower-right at pivot `P` and base `M`. Extend `PM` by its own length to `T`, and step horizontally left from `P` by the same length to `H`; at `M`, raise a perpendicular to `PT`, then swing an arc centered at `O` from `T` upward to meet it at `N`. Fill `△PFM` with C, `△PNM` with A, and extend a ribbon of width `R / 16` in shade A downward from `H → P → T`.

The SVG centers the unit inscribed circle at `(0, 0)` (`viewBox="-1 -1 2 2"`) and uses a clip path to keep the lower half of the stroke while including the near wing, overlapping same-colored shapes internally so anti-aliasing never exposes hairlines. The stroke width in markup is `0.125` (`R / 8`), yielding an exposed ribbon width of **`0.0625`** (`R / 16`):

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 2 2">
  <defs>
    <clipPath id="silhouette"><path d="M-1 0.1768L-0.3062 0.1768L0.6597 0.4356L1 0.4356L1 1L-1 1ZM-0.3062 0.1768L0.4356 -0.6597L0.1768 0.3062Z"/></clipPath>
  </defs>
  <rect x="-1" y="-1" width="2" height="2" fill="#eee"/>
  <polygon fill="#ccc" points="-0.3062,0.1768 -0.3536,-0.6124 0.1768,0.3062"/>
  <g clip-path="url(#silhouette)">
    <polygon fill="#aaa" points="-0.3062,0.1768 0.4356,-0.6597 0.1768,0.3062"/>
    <polyline fill="none" stroke="#aaa" stroke-width="0.125" points="-0.8062,0.1768 -0.3062,0.1768 0.6597,0.4356"/>
  </g>
</svg>
```

## Reproduction & Verification

Requires **Node.js 22 or newer** with zero third-party dependencies and no package installation.

```sh
npm run check  # Read-only verification of Euclidean invariants and finalized assets
npm run build  # Regenerate both assets from the geometric construction
```

`scripts/crane.mjs` derives every vertex and the ribbon outline directly from the compass-and-straightedge relations. The SVG expresses the one-sided ribbon through clipping; the PNG derives the equivalent ribbon polygon from the same exact floating-point geometry and samples pixel centers. Triangles and ribbon are solid-filled with no anti-aliasing. The PNG uses a 3-color indexed palette whose pixels are strictly `#AAA`, `#CCC`, and `#EEE` with no alpha channel.

Verification checks all compass-and-straightedge invariants (equal lengths, `90°` orthogonality, collinearity, and concyclicity), the SVG structure, and the PNG's dimensions, palette, data integrity, and every pixel; compression byte differences are never mistaken for visual changes. Because browsers typically anti-alias SVGs, use the PNG whenever exact 3-color pixels are required.

On every push and Pull Request, GitHub Actions validates the assets, rebuilds them, and confirms the generated output matches the checked-in files.

## Files

```text
index.html            Standalone compass-and-straightedge construction animation
assets/
  CrAnE.svg          Final vector asset
  CrAnE.png          Final 1024 × 1024 three-color raster asset
  CrAnE-construction.gif  Embedded README construction animation, 640 × 640
  background/
    GrusGrus.png     Original desaturated gray crane avatar
    xhugoliu.png     acex geometric X avatar
    CrAnE-grid.png   Initial 16 × 16 grid version
scripts/
  crane.mjs          Euclidean definition, build, and verification
  preview.mjs        Local animation preview server
```

`CrAnE.svg` and `CrAnE.png` are the finalized assets, `CrAnE-construction.gif` is used for README previews, and `background/` preserves the design lineage.

## License

[MIT](./LICENSE)
