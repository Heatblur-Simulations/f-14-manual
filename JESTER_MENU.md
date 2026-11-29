# 交互式 Jester 菜单组件

`src/jester_iceman/overview.md` 里的“交互式指令转盘”来自
`jester-radial-menu-vue` 原型。现在它已经重构为**可直接嵌入任意 mdBook 页面**的零构建组件，
代码位于 `js/jester/`、`theme/jester-menu.css` 和 `src/jester/`。

## 来源

菜单结构、背景图、类别图标与三角形精灵来自 `jester-radial-menu-vue`
（作者“深海彡夕”，`src/cn.md` 中已有致谢）。本目录中的版本是在其基础上的无框架重构；
数据与渲染代码随本手册发布。原 Vue 项目保留作为设计参考，不再作为发布版本。

## 设计目标

1. **交互一致**：八个扇区、悬停高亮、左键进入、右键返回、中心回主菜单、
   类别图标与颜色、编号与 PRESS 标签、备注栏都与原 Vue 版本一致。
2. **页面可选**：任何 Markdown 页面写一个 `<div class="jester-menu"></div>` 就能使用；
   同一页可以放多个实例；用属性决定初始语言、Jester/Iceman、甚至直接打开某个子菜单。
3. **数据与渲染分离**：菜单文本集中在 `js/jester/jester-menu-data.js`，
   渲染器不关心具体内容；新增菜单不需要改 JS。
4. **零构建**：不引入 npm、Vue、Element UI 或打包步骤。mdBook 只负责复制静态文件，
   贡献者改完数据刷新页面即可看到结果。

## 为什么不再打包 Vue 单页应用

| 方案 | 额外体积 | mdBook 契合度 | 维护成本 |
| --- | --- | --- | --- |
| 原 Vue SPA + iframe | ~1.0 MB JS/CSS + 4.9 MB 中文字体 | 差：固定画布、双滚动条、无法跟随手册主题 | 需要 Node 构建链 |
| Vue 2 库模式打包 | ~150–250 KB | 中：需要挂载点和构建产物 | 需要 Node 构建链；Vue 2 / Element UI 已停止维护 |
| **本方案：原生组件** | 数据 68 KB + 渲染器 39 KB + 图片（约 306 KB，按需） | 好：普通 DOM、跟随主题、可多实例 | 无构建；只需改数据 |

环形菜单的主体本来就是命令式 Canvas 绘制，Vue 的响应式在这个场景里收益很小；
原来的 `el-switch` 和 `v-loading` 用几十行原生代码即可替代。去掉构建链后，
手册贡献者不必安装 Node 依赖也能维护菜单内容。

## 快速开始

在任意 Markdown 文件里直接写：

```html
<div class="jester-menu"></div>
```

重新构建（或本地 `mdbook serve`）后即可看到默认的中文 Jester 主菜单。
组件会自动初始化所有 `.jester-menu` 与 `[data-jester-menu]` 容器。

同一份数据可以服务多个页面：例如在与空对地武器相关的章节里放一个
`data-open="AIR TO GROUND"` 的实例，打开页面时就直接显示对应子菜单。
`div` 已加入 `.markdownlint.yaml` 的 `MD033` 白名单。

### 可配置属性

| 属性 | 默认值 | 说明 |
| --- | --- | --- |
| `data-ai` | `jester` | `jester` 或 `iceman`，初始机组成员 |
| `data-lang` | `cn` | `cn` 或 `en`，初始显示语言 |
| `data-open` | 无 | 初始打开的菜单，支持 `/` 或 `>` 分隔的路径 |
| `data-state` | 无 | JSON，覆盖备注栏（remark）引用的状态值 |
| `data-assets` | 自动 | 覆盖图片资源目录，默认由脚本 URL 推导为 `/jester/` |
| `data-print` | 无 | 设为 `show` 时在 PDF/打印输出中显示；默认隐藏 |

`data-open` 的每一段可以是 1 基序号、英文原名或中文译名：

```html
<div class="jester-menu" data-open="AIR TO GROUND"></div>
<div class="jester-menu" data-open="4"></div>
<div class="jester-menu" data-open="空对地"></div>
<div class="jester-menu" data-open="NAVIGATION/4"></div>
```

`data-state` 用于让备注栏显示具体挂载/状态。键名与数据文件的 `states` 对应：

```html
<div class="jester-menu"
     data-open="AIR TO GROUND"
     data-state='{"a2g":{"weaponActive":"GBU-12","pair":"SGL"}}'></div>
```

未提供的字段会沿用数据文件里的默认值（当前演示值为 `MK-82` / `CPT/PLT` / `SGL` 等）。

### 交互

- 左键点击扇区：进入子菜单（叶子节点不动作）。
- 右键或“返回”按钮：退回上一级。
- 点击内圆（转盘中心）：回到主菜单。
- 键盘 `1`–`8`（画布聚焦或鼠标悬停时）：选择对应扇区；`Enter` / 空格：选择当前悬停扇区；
  `Backspace` / `Esc`：返回；`Home`：主菜单。
- 工具条：`中文 / EN` 切换语言，`Jester / Iceman` 切换菜单，
  “返回 / 主菜单”用于触屏和键盘用户。
- 状态行显示当前菜单路径和操作提示；这些状态同时写入容器的
  `data-menu-path`、`data-lang`、`data-ai`、`data-hover-sector` 属性，便于调试和自动化测试。

### 通过 JS 控制

初始化后，实例挂在容器元素上：

```js
const menu = document.querySelector(".jester-menu").jesterRadialMenu;
menu.openPath("AIR TO GROUND"); // 也可以传 ["NAVIGATION", "4"]
menu.setLanguage("en");
menu.setAi("iceman");
menu.home();
menu.destroy();
```

动态插入的内容可以调用 `window.initJesterMenus(root)` 手动扫描并初始化新节点。
公开的方法还有 `enter(index)`、`back()` 和 `openPath(path)`。

## 数据文件

`js/jester/jester-menu-data.js` 只做一件事：给 `window.JesterMenuData` 赋值。
用 JS 赋值而不是 `fetch()` JSON，是为了让 `book/html` 被直接以 `file://` 打开、
或在游戏内离线浏览器里使用时也能加载，不受 fetch/CORS 限制。

```js
window.JesterMenuData = {
  schema: 2,
  categories: [
    { name: "radar", icon: { x: 6, y: 7, w: 50, h: 50 }, color: "#d4c618" }
  ],
  labels: {
    cn: { mainMenu: "主菜单", press: "按下", back: "返回", home: "主菜单",
          language: "语言", ai: "AI 机组成员", hint: "…", canvasLabel: "…" },
    en: { mainMenu: "Main Menu", press: "PRESS", back: "Back", home: "Main menu" },
    category: { RADAR: "雷达", RADIO: "无线电" }
  },
  states: {
    a2g: { weaponActive: "MK-82", aimMode: "CPT/PLT", pair: "SGL" }
  },
  menus: {
    jester: [ /* Entry[] */ ],
    iceman: [ /* Entry[] */ ]
  }
};
```

一个菜单项（Entry）的字段：

```js
{
  name: "AIR TO GROUND",   // 必填；字符串，或字符串数组（每个元素一行，最多 3 行）
  a: "空对地",              // 可选；中文翻译，结构同 name；缺省时回退到 name
  category: "WEAPONS",     // 可选；必须是 categories 中的 name（不区分大小写）
  remark: "a2g | aimMode, pair, fuze, quantity, weaponActive", // 可选
  children: [ /* Entry[] */ ] // 可选；最多 8 个，叶子节点直接省略
}
```

- 每个层级最多 **8** 个条目，与游戏里的八个扇区一致；第 9 个之后不会显示。
- `name` / `a` 最多 3 行；每行建议不超过 26 个字符，否则会挤到相邻扇区。
- 用 `{ "name": "_blank" }` 占一个空扇区（通常放在末尾），它不显示编号、不可点击。
- `remark` 的模板格式为 `系统 | 字段1, 字段2, ...`，字段必须存在于 `states[系统]`；
  进入该菜单时会在中心下方显示这些值的组合。
- 旧的 `parent`、`binary`、`alt` 字段已废弃，不要再添加。

### 新增或修改菜单

1. 编辑 `js/jester/jester-menu-data.js`（保持 2 空格缩进，便于 diff）。
2. 运行数据校验：

   ```bash
   node tools/validate-jester-menu.mjs
   ```

3. 运行逻辑测试：

   ```bash
   node tools/test-jester-menu.mjs
   ```

4. 本地预览：

   ```bash
   node tools/preview-server.mjs
   ```

   打开浏览器访问 `http://127.0.0.1:8787/preview/jester-menu.html`。它模拟构建后的目录结构，
   并额外展示 `data-open` / `data-state` / Iceman 三个实例，右上角可以切换深色主题。

### 从旧 Vue 原型重新导入

如果之后从游戏导出或从 `jester-radial-menu-vue` 更新了数据，可以重新生成：

```bash
node tools/convert-jester-menu-data.mjs [menu_data.js] [输出文件]
```

默认读取 `../jester-radial-menu-vue-master/src/components/menu_data.js`，
写入 `js/jester/jester-menu-data.js`。转换会：

- 删除 `parent`、`binary`、`alt` 和类别里未使用的 `value` URL；
- 删除空翻译与空 `children`；
- 把类别 `UTILITYS` 修正为 `UTILITY`（并在 stderr 提示）；
- 补充组件需要的 `labels` 与演示用 `states.a2g`。

转换后仍然要跑校验与测试。

## 实现说明

- **画布**：逻辑尺寸 700×700，菜单半径、文字坐标与原型一致（内径 115、外径 300）；
  按 `devicePixelRatio` 放大 backing store，再缩放到容器宽度，所以在高分屏和缩放页面上都清晰。
- **扇区判定**：保留原型的旋转 + 取整公式，索引 0 在正上方、顺时针递增；
  指针坐标通过 `getBoundingClientRect()` 换算，画布缩放或页面缩放都不会错位。
- **资源**：背景图、三角形、类别图标放在 `src/jester/img/`，由 mdBook 复制到
  `book/html/jester/img/`；组件根据自身脚本 URL 推导资源目录，也可用 `data-assets` 覆盖。
  Jester 与 Iceman 的背景图按需加载，未切换时不会下载另一张。
- **长文本**：超过约 220 逻辑像素的名称会自动缩小字号（最低 11px），
  避免少数超长英文名在 700px 画布上贴边或被裁切。
- **字体**：保留 23 KB 的 BebasNeue 用于菜单标题；中文改用系统字体栈
  （微软雅黑 / 苹方 / 思源黑体 / Noto Sans CJK），不再打包 4.9 MB 的 DroidSansFallback。
- **多实例**：所有状态都挂在实例上，不使用 `document.getElementById` 或全局变量；
  同一页可以放多个菜单，互不影响。
- **打印/PDF**：默认隐藏组件，避免 mdbook-pdf 截到未完成绘制的黑块；
  需要出现在 PDF 中时加 `data-print="show"`（此时仍会隐藏按钮和提示行）。

## 与原 Vue 版本的行为差异

除视觉与交互保持一致外，重构修正了几处原型中的问题：

- 初次加载时不再错误高亮第 3 个扇区（原 `trackAngle = -1` 的副作用）。
- 类别 `UTILITYS` 拼写错误不会再导致绘制崩溃；未知类别会退回中性图标/颜色。
- 普通文本备注现在显示备注内容，而不是重复菜单名。
- 扇区索引做了 8 取模，边界角度不会落到空索引。
- 选择动作改为在 `pointerup` 时触发并带 14 px 拖拽容差，触屏横向滚动不会误选。
- 去掉 Element UI 的加载遮罩和开关，改用原生按钮，键盘可操作。

新增能力：键盘快捷键、触屏操作、路径面包屑、`data-open` 初始子菜单、
`data-state` 状态注入、多实例、`data-print`、数据校验器与逻辑测试。

## 已知限制

- 每层最多 8 项，这是游戏环形菜单本身的限制；校验器会报错。
- Canvas 对屏幕阅读器不友好；状态行和工具条提供了路径与返回/主菜单操作，
  但扇区内容仍需通过视觉或键盘数字键访问。
- 菜单文本绘制在 canvas 上，不会进入 mdBook 的搜索索引；需要被搜索的内容应写在正文里。
- 中文显示依赖阅读者的系统中文字体；没有像原型那样内置 CJK 字体，以换取页面体积。
- 需要支持 Canvas 2D、`PointerEvent` 和 `URL` 的现代浏览器
  （Chrome / Edge / Firefox / Safari 最新版；不支持 IE11）。
- 窄屏下画布按容器等比缩小，标签会变小；建议横屏或在大屏上使用。
- 暂不支持 URL hash 深链接（例如 `#jester=AIR TO GROUND`）；目前用 `data-open` 即可。
- 原 Vue 项目保留在 `jester-radial-menu-vue-master/` 作为设计参考，
  菜单数据的规范来源是本仓库的 `js/jester/jester-menu-data.js`。

## 文件清单

| 路径 | 作用 |
| --- | --- |
| `js/jester/jester-menu-data.js` | 菜单数据、类别、文案、状态（主要维护对象） |
| `js/jester/jester-menu.js` | 渲染、交互、初始化和公开 API |
| `theme/jester-menu.css` | 组件样式与打印规则 |
| `src/jester/img/` | 背景图、扇区三角形、类别图标 |
| `src/jester/fonts/BebasNeue-Regular.woff` | 菜单标题字体 |
| `tools/convert-jester-menu-data.mjs` | 从旧 Vue 数据生成新数据 |
| `tools/validate-jester-menu.mjs` | 数据校验 |
| `tools/test-jester-menu.mjs` | 无浏览器逻辑测试 |
| `tools/preview-server.mjs` | 本地预览服务器 |
| `preview/jester-menu.html` | 预览页面（不参与 mdBook 构建） |

`book.toml` 已把 `theme/jester-menu.css` 加入 `additional-css`，
把数据与组件加入 `additional-js`。CI 的 `Linter` 工作流会运行数据校验和逻辑测试。
