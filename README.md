# dsh-wallpaper

为 DeepSeek Harness（DSH）提供**纯色主题**与**图片壁纸**的客户端插件。主题、壁纸与玻璃效果都通过公开的 Client 扩展点实现，不改官方主题，也不接管官方设置里的明暗模式。

- 适配版本：DSH `0.3.0-rc.2`（`engines.dsh: ^0.3.0-rc.2`）
- 入口：**设置 → 壁纸与主题**
- 插件包名：`dsh-wallpaper`
- 本期不包含视频背景

## 功能

设置页顶部固定显示实时预览，下方是一条水平导航（**主题 / 壁纸 / 背景效果 / 高级**），一次只显示一个分区，切换不再需要长距离纵向滚动；最后停留的分区会被记住。

### 1. 主题

- 官方外观保持不变；插件只在官方当前浅色/深色主题之上叠加 `--dsw-alias-*` 配色令牌，不会替换或修改官方 `light` / `dark` / `system` 偏好。
- 内置 8 套纯色方案：官方、宣纸、雾蓝、松石、樱霞、紫藤、苔绿、琥珀。每套都分别提供浅色和深色版本。
- 自定义配色：可分别编辑浅色和深色版本，调整背景、表面、侧栏、正文、强调色五个颜色。
- 实时预览：设置页顶部有迷你 DSH 界面预览，可独立切换浅色/深色进行查看，不影响实际外观设置。
- 可读性保护：
  - 预览下方显示正文与背景、表面、侧栏的对比度，低于 `4.5:1` 时给出提示；
  - 强调色会自动校正为可读的强调文字色与按钮填充色；
  - 官方外观设置仍然是明暗模式的唯一来源。

### 2. 壁纸

- 添加方式：
  - **添加图片**：多选本地图片；
  - **添加文件夹**：通过文件夹选择器导入其中的图片；
  - **添加 URL**：输入 `http://` 或 `https://` 图片地址。
- 导入时显示逐文件进度，可取消；读取失败或跳过的图片会在结果中提示数量。
- 预览：壁纸以缩略图网格显示，点击即可设为当前壁纸；预览区域同步显示效果。
- 大图库性能：导入时会把每张图缩成最长边 480 px 的 JPEG 缩略图并单独保存，图库只解码缩略图；网格按 24 张一页渲染，配合 `content-visibility` 跳过屏幕外卡片，因此 100+ 张大图时滚动仍然流畅。
- 轮播：
  - 可设置间隔（10 秒、30 秒、1 分钟、5 分钟、15 分钟、30 分钟、1 小时）；
  - 支持随机顺序与手动「下一张」；
  - 切换前会先解码目标图片；新图在始终不透明的底图上淡入，或旧图淡出露出已经换好新图的底图，不会在中途透出底层背景；过渡时长可调（200–2000 ms），并遵循系统的“减少动画”偏好。
- 画面设置：填充 / 适应 / 平铺，亮度 60%–130%。
- 存储：
  - 设置保存在当前浏览器的 `localStorage`；
  - 本地图片以 Blob 形式保存在当前浏览器的 IndexedDB（数据库名 `dsh-wallpaper`），不会上传；
  - 每张本地图片另存一份小尺寸缩略图（同一条记录内的 `thumb` 字段）；
  - URL 壁纸只保存链接，由浏览器直接加载。
  - 最多 120 张；单个本地文件最大 25 MB；文件夹中的非图片文件会被忽略。

### 3. 背景效果

壁纸启用后，界面面板会使用所选材质：

- **无**：不额外模糊，壁纸透过半透明纯色面板直接显示；
- **毛玻璃**：模糊面板背后的壁纸并提高饱和度；
- **液态玻璃**：更深的模糊与饱和度，叠加高光、内描边和阴影。

可调参数：面板不透明度、模糊、饱和度、高光、内描边、阴影。

### 4. 高级：按组件控制

高级面板可以为以下七个区域分别开启“单独控制”，设置各自的材质与参数：

| 区域 | 覆盖内容 |
| --- | --- |
| 侧栏 | 左侧工作区、会话列表与会话操作区域 |
| 顶栏 | 会话顶栏与视图标签栏 |
| 窗口栏 | Windows 顶部标题条（窗口控制按钮所在的那一条），与顶栏默认共用全局效果，可单独拆开 |
| 主内容区 | 中央主面板与对话内容背景 |
| 输入区 | 底部输入卡片 |
| 右侧面板 | 右侧工具面板 |
| 菜单与弹窗 | 下拉菜单、弹窗、设置窗口；菜单的模糊来自菜单材质层，弹窗通过遮罩层应用模糊 |

每个区域可继承全局效果，也可单独选择“纯色 / 无 / 毛玻璃 / 液态玻璃”。选择“纯色”会保持主题不透明底色，不应用壁纸效果，便于在复杂壁纸上优先保证可读性。

顶栏与窗口栏都只覆盖一条窄区域，它们背后是壁纸而不是消息内容（DSH 的顶栏是列内固定 chrome，消息不会滚到它下面）。顶栏区域的材质不会再和主内容材质叠加，所以把该区域的「模糊」调到 0、再降低不透明度，就能直接看到壁纸。

## 安装

本工程不会自行安装到 DSH，也不会修改 profile；交付时并未在 DSH 中启用，以免影响当前工作环境。

### 通过插件管理页面安装本地目录

1. 打开 DSH 的 **设置 → 插件**；
2. 选择 **添加插件**，填入本目录的绝对路径（即包含 `package.json` 的 `dsh wallpaper` 目录）；
3. 启用后，重启或重载当前 DSH 窗口，打开 **设置 → 壁纸与主题**。

> 如果 DSH 的 Web 服务加载了客户端插件，页面会通过客户端模块 HMR 收到更新；但首次新增插件行通常仍需按插件管理器提示重载。由于本包未做运行时实测，请以插件管理器的安装结果为准。

### 通过命令行安装（可选）

在已经把 `dsh` 命令加入 PATH 的环境中，可以使用 profile 安装命令添加本地目录，例如：

```bash
dsh plugin --profile desktop add link:"E:/DeepSeek Harness/DSH Plugin/dsh wallpaper"
```

实际 profile 名称以你当前运行的 DSH 为准。这条命令只是说明，本工程没有执行它。

## 使用

1. 打开 **设置 → 壁纸与主题**。
2. 在顶部「实时预览」切换浅色/深色，检查配色和可读性。
3. 用预览下方的水平导航切换分区（也可用左右方向键、Home / End），上次停留的分区会被记住。
4. 在「主题」中选择预置方案，或点「以当前主题为起点自定义」后编辑五个颜色。
5. 在「壁纸」中添加图片、文件夹或 URL，点击缩略图设为当前壁纸；按需开启轮播，图库较多时点「显示更多」继续加载。
6. 在「背景效果」中选择无 / 毛玻璃 / 液态玻璃并调整参数。
7. 需要更细控制时切到「高级」，选择组件并开启单独控制。
8. 点预览右上角的「查看实际效果」关闭设置窗口，查看真实界面。

所有修改即时生效并自动保存。

## 可读性设计

- 官方主题下，插件只在启用壁纸时让背景和面板材质生效；未启用壁纸时不会覆盖任何主题颜色。
- 非官方主题通过官方主题令牌覆盖表面、文字、边框、交互态与代码块等颜色，错误/成功/警告等状态色保留官方值。
- 正文默认对比度经过预设校验，全部预置方案在浅色和深色下都 ≥ 4.5:1。
- 自定义配色会显示实测对比度并提醒；强调文字与强调按钮颜色会自动向可读方向校正。
- 面板默认不透明度为 78%（毛玻璃）或 70%（液态玻璃），可在 25%–100% 间自行调整；对关键区域可切为「纯色」。
- 菜单与弹窗继承全局材质；弹窗面板不额外叠加 `backdrop-filter`，改用半透明渐变，并由遮罩层（`--dsw-mask-blur`）提供模糊。消息卡片、代码块、输入区仍有各自底色，避免正文直接压在壁纸上。

## 技术说明

### 客户端模块

`lib/client.js` 是单文件客户端 bundle，采用 DSH 的 `window.__ModuleLoader__.load({ id, factory(require) })` 格式，仅从浏览器的 `react` 模块表加载 React，不导入任何 `@deepseek-ai/dsh-client-*` 作为运行时模块。

`dsh.client` 配置：

```json
{
  "platform": "web",
  "immediately": true,
  "inject": [
    "@deepseek-ai/dsh-client-locale",
    "@deepseek-ai/dsh-client-ui-theme",
    "@deepseek-ai/dsh-client-ui-settings"
  ]
}
```

Client 入口通过 Cordis 服务注入 `slots`、`theme`、`locale`，并注册：

- `settings.section`：`dsh-wallpaper` 设置页；
- `settings.section.icon`：设置左侧导航的图标（id 与分区 id 相同）；
- `shell.overlay`：常驻样式宿主与轮播计时器（没有可见控件）。

### 设置导航图标

DSH 设置窗口的左侧导航通过 `settings.section.icon` 插槽按分区 id 取图标；没有注册项时会退回通用齿轮，所以新分区默认显示齿轮。本插件用自己的 `dsh-wallpaper` id 注册了一个 16 px 的壁纸轮廓图标（`src/client/ui/icon.js`），颜色用 `currentColor`，因此会自动跟随导航项的普通/悬停/选中颜色与明暗主题。

想换成自己的图标：

1. **继续用矢量图标**：修改 `src/client/ui/icon.js` 里 `WallpaperIcon` 的 SVG 路径并重新 `npm run build`；保持 `currentColor` 描边即可随主题变色。
2. **用现成图片**：把 `WallpaperIcon` 改成渲染 `<img src="data:image/svg+xml;base64,..." width={size} height={size} aria-hidden="true" />`（或打包进 `files` 的资源路径）。图片同样建议 16×16 或可缩放的 SVG，避免在导航行里模糊。
3. **不要图标改动只改名称**：分区名称来自 `settings.section` 的 `label`（即 `locale` 里的 `section.title`），与图标互不影响。

### 主题与效果叠加

- 配色以 `ctx.theme.overrideTokens('dsh-wallpaper', tokens)` 叠加，每个令牌都带 `{ light, dark }` 值。
- 壁纸层使用 `body::before`（底层 A）与 `body::after`（上层 B）两层固定背景，由 CSS 变量控制图片、透明度与过渡时长。底层始终不透明；切换时要么上层淡入，要么上层淡出、露出已换好新图的底层，所以合成不透明度不会跌到 1 以下。
- 玻璃材质使用 `--dswp-*` 自定义变量（按组件分 `-bg` / `-filter` / `-shadow`），放在侧栏根节点、会话顶栏、主面板、输入卡片、右侧面板的 `::before` 材质层中（`position: absolute; inset: 0; z-index: -1`）。输入卡片与右侧面板原本已有定位，其余容器增加 `position: relative`；材质层自身不承载任何内容，除下文全屏右侧面板外，宿主容器不会由本插件新增 `backdrop-filter`、`filter` 或 `isolation`，因此不会成为其中固定定位 Tooltip / 菜单的包含块或新的堆叠边界。全局样式按 0.3.0-rc.2 的槽位锚点和 `data-*` 属性定位：
  - `[data-slot="sidebar"]` 与 `[data-slot="main"]`
  - `[data-conversation-header-leading]`
  - `[data-composer-card]`
  - `[data-sidebar-right-panel]`
  - `body > :not(#root) [role="dialog"]` 与 `[data-menu-material]`
- 不依赖已编译的 CSS Modules 类名。
- 菜单使用官方菜单材质层的 `--dsw-menu-surface-fill` / `--dsw-menu-backdrop-filter` 令牌；弹窗只改背景、渐变与阴影，不额外套背景模糊；弹窗的模糊通过宿主遮罩使用的 `--dsw-mask-blur` 令牌应用（设置窗口、Modal、图片灯箱、侧栏抽屉的遮罩以及桌面 onboarding 的 `.blurred` 页面都会读取它）。这样弹窗内未 portal 的固定定位浮层不会因面板自身带滤镜而改变包含块。
- 右侧面板在 `[data-sidebar-right-panel="fullscreen"]` 下会获得 `isolation: isolate` 和 `z-index: 40`：前者让材质层留在面板自己的堆叠上下文内（全屏时面板覆盖会话，不能让 `-1` 的材质逃到会话内容后面），后者沿用宿主全屏面板相对 frame overlays 的层级。普通停靠模式不创建这个局部堆叠上下文。
- 右侧面板收起时不再绘制材质：面板元素在收起后仍然挂载（内容滑出画面），如果材质层不跟随开关，右侧会残留一块毛玻璃遮挡会话；现在只有 `[data-sidebar-right-open]` 时才有材质层。
- 会话根节点（`[data-slot="main"] [data-phase]`）会被强制设为透明背景。材质层使用 `z-index: -1` 藏在内容背后（这样不会把固定定位的 Tooltip 关进局部堆叠上下文），负 z-index 图层排在祖先背景之前；若会话根节点自己绘制不透明的 `--dsw-alias-bg-base`（例如主题/壁纸令牌被后注册的层或第三方插件改写），顶栏材质就会被盖住，表现为「顶栏怎么调都没反应」。强制透明后，即使基色令牌不是透明，顶栏材质也始终可见、可调。
- Windows 顶部标题条（`.frame::before`）使用独立的 `--dswp-titlebar-*` 变量，不再与顶栏共用 `--dswp-header-*`：两者默认都继承全局效果，但在「高级 → 窗口栏 / 顶栏」里可以分开调，改一个不会牵连另一个。
- 主内容材质从会话顶栏下沿开始：常驻宿主用 `ResizeObserver` 量出顶栏高度写入 `--dswp-header-h`，`[data-slot="main"]` 的材质层 `top` 取这个值。否则顶栏区域会同时叠着「主内容材质 + 顶栏材质」两层不透明度，顶栏调到多透明都只能透出下面那层材质，透不到壁纸。拆开后顶栏的不透明度才真正作用在壁纸上。
- 壁纸激活时会去掉 Windows 中列左上角的 16px 圆角：中列带 `overflow: hidden`，圆角会把顶栏材质裁出一个缺口，露出下面的壁纸。方角后顶栏与窗口栏、侧栏齐平。
- 顶栏、窗口栏、主内容区的内描边只画在不与相邻材质相接的边上（顶栏/窗口栏画左右，主内容区画左右和底边），所以 1px 亮线不会压住视图标签的蓝色指示条，也不会在中列接缝处多出一条线。
- 插件卸载时移除主题令牌、样式、事件订阅、轮播计时器，并回收 IndexedDB 对应的对象 URL。

### 设置与数据

- `localStorage` 键：`dsh-wallpaper.settings.v1`
- IndexedDB：数据库 `dsh-wallpaper`，对象仓库 `images`（`keyPath: 'id'`）
- 不创建服务端路由，不发送网络请求（只有用户填写的 URL 图片由浏览器直接加载）。
- 清除浏览器站点数据或卸载插件不会自动删除 IndexedDB 中的本地壁纸；可在设置页使用「清空壁纸库」。

## 已知限制

- 本期不支持视频背景。
- 仅支持浏览器可直接解码的图片格式；无法解码的格式（例如部分 HEIC 文件）会被跳过并计入失败数量。
- URL 壁纸需要地址可被浏览器直接加载；需要登录、防盗链或依赖特殊请求头的地址可能加载失败。
- 文件夹通过浏览器的目录选择器导入，受浏览器支持情况影响；导入会递归收集该文件夹下的图片文件，忽略其他文件。
- 本地图片与设置只存在当前浏览器/设备中，不会在多个设备或浏览器之间同步。
- 效果依赖 Chromium 对 `backdrop-filter`、CSS `:has()`、CSS 自定义属性与 `@property` 的支持；DSH Desktop 的 Chromium 版本满足要求。其他嵌入浏览器需自行确认。
- 玻璃材质放在内容背后的独立 `::before` 层；侧栏根节点、顶栏和主内容区会增加 `position: relative`（输入卡片与右侧面板原本已有定位）。这不会创建固定定位包含块，但若其他插件在这些区域内部依赖非常规的负 z-index 装饰，或给上层容器添加不透明背景，显示效果可能需要单独复核。
- 主面板与顶栏新增 `position: relative` 后，会改变其内部“没有更近定位祖先”的 absolute 子元素的基准。DSH 核心会话与顶栏未发现依赖更外层定位的 absolute 子元素，但已安装的第三方 main / header slot 内容（例如其他面板或头栏插件）未逐一核对，切换这些页面时应留意布局。
- 全屏右侧面板使用 `isolation: isolate` 与 `z-index: 40` 来保留玻璃材质和宿主层级；这会把右栏内 dockkit 浮动面板的 z-index 限制在面板自身的堆叠上下文内，与宿主原本让它们参与 frame 堆叠的行为不同。普通停靠模式不受影响，但全屏右栏中的浮动面板/工具提示层序仍需实机验证。
- 弹窗面板自身不叠加背景模糊；模糊通过遮罩层的 `--dsw-mask-blur` 应用（使用官方遮罩的 Modal、设置窗口、图片灯箱和侧栏抽屉会生效）。不使用官方遮罩的自定义弹窗不会额外获得模糊；弹窗仍会应用不透明度、高光、描边与阴影设置。桌面端 onboarding 的 `.blurred` 会把该值当作 CSS `filter`，所以弹窗打开时整页也会一起模糊；该页内部固定元素的影响未实测。
- 早期版本导入、没有缩略图的旧记录会回退到原图做缩略图，图库仍按页渲染；重新导入或清空后可获得缩略图。缩略图让 IndexedDB 占用略微增加（每张约几十 KB）。
- 为了配色与玻璃材质，插件覆盖了约 70 个 0.3.0-rc.2 的 `--dsw-*` 令牌，并依赖前述 `data-*` 锚点；它们不是长期稳定的公开 API。`engines.dsh` 范围允许 0.3.x，但升级后应重新检查或实测。
- 未在真实 DSH 中与“侧栏替换类”插件（例如会重写侧栏或主面板结构的插件）或第三方主题同时验证；若材质覆盖不完整，请先只保留本插件观察。
- 若同时启用了其他壁纸/背景插件（例如 `dsh-wallpaper-bg`），请只保留一个，否则背景层和设置页可能互相覆盖。

## 开发与校验

```bash
# 首次安装构建依赖（esbuild；React 仅供 Node 端的渲染冒烟检查）
npm install

# 打包 src/client 到 lib/client.js
npm run build

# 静态校验、状态机检查与 zh/en 服务端渲染冒烟
npm run check
```

校验不会启动 DSH、不会写入 profile，也不会影响正在运行的应用。

### 配置速查：改哪里

| 要改什么 | 位置 |
| --- | --- |
| 包名 / 插件 id | `package.json` 的 `name`，同时改 `cordis.patch.yml` 里的 `id` 和 `name`（三处必须一致） |
| 版本号 | `package.json` 的 `version`，以及 `package-lock.json` 顶层和 `packages[""].version`（两处保持同步） |
| 插件管理器里的名称与简介 | `locale/zh.json`、`locale/en.json` 的 `meta.title` / `meta.description` |
| 插件管理器图标 | `icon.svg`（`package.json` 的 `icon` 字段指向它） |
| 设置左侧导航图标 | `src/client/ui/icon.js` 的 `WallpaperIcon`（16×16、`currentColor`） |
| 设置页里的全部文案 | `src/client/i18n.js`（`zh` / `en` 两套字典，键名必须一一对应） |
| 默认参数（壁纸开关、填充、亮度、轮播、上限等） | `src/client/store.js` 顶部的 `defaultSettings()` 与 `MAX_IMAGES` / `MAX_FILE_BYTES` / `THUMB_MAX_SIDE` / `GALLERY_PAGE_SIZE` 等常量 |
| 材质默认值（不透明度、模糊、饱和度、高光） | `src/client/palettes.js` 的 `EFFECT_DEFAULTS` |
| 主题预设与内置配色 | `src/client/palettes.js` 的 `OFFICIAL_PALETTES` / `PRESETS` |
| 需要单独控制的组件清单 | `src/client/palettes.js` 的 `COMPONENT_IDS` 与 `COMPONENT_COLOR_KEYS`，文案在 `i18n.js` 的 `advanced.component.*` |
| 壁纸层、设置页样式、玻璃样式 | `src/client/styles.js`（`APP_CSS` 设置页，`GLASS_CSS` 壁纸与玻璃） |
| 令牌投影（设置 → `--dswp-*` / 主题令牌） | `src/client/tokens.js` |
| 设置页结构与交互（导航、预览、壁纸库） | `src/client/ui/page.js`，控件在 `src/client/ui/controls.js` |
| 客户端入口与插槽注册 | `src/client/index.js`（`settings.section`、`settings.section.icon`、`shell.overlay`） |
| 支持的 DSH 版本 | `package.json` 的 `engines.dsh` |

改完之后：

1. `npm run build` 重新生成 `lib/client.js`（这是唯一被打包进 DSH 的客户端产物，不要手改）；
2. `npm run check` 跑静态校验与 zh/en 渲染冒烟；
3. 回到 DSH：**设置 → 插件** 里把 `dsh-wallpaper` 关掉再打开，或直接重载窗口；插件管理器里的名称、简介、图标来自 `locale/` 与 `icon.svg`，同样要重载后才能看到；
4. 只改设置页文案或默认值时，不需要重装插件，但已保存的设置不会被重置——想看新默认值用设置页底部的「恢复默认外观」，或在开发者工具里删掉 `localStorage` 的 `dsh-wallpaper.settings.v1`。

### 目录结构

```text
dsh wallpaper/
  package.json            DSH 插件清单与脚本
  cordis.patch.yml        插件行补丁
  index.js                Host 入口（空操作，保留 bundle 生命周期）
  lib/client.js           构建产物（单文件浏览器 bundle）
  icon.svg                插件图标
  locale/                 插件管理器的中英文元数据
  src/client/
    index.js              Client 入口：服务、槽位、主题层
    store.js              设置、壁纸库、导入、轮播与对象 URL 状态
    palettes.js           预设、颜色运算、表面材质计算、令牌映射
    tokens.js             将状态投影为主题覆盖层
    db.js                 IndexedDB 封装
    i18n.js               设置页中英文字典
    styles.js             设置页样式与全局壁纸/玻璃样式
    ui/                   控件、预览、设置页、常驻宿主
  scripts/
    build.mjs             esbuild 打包并包装为 ModuleLoader 模块
    check.mjs             静态校验脚本
    render-check.mjs      用 React 19 在 Node 端渲染设置页与常驻宿主
```

### 验证状态

本工程按用户要求未进行 DSH 运行时实测（未安装、未启用、未打开设置页）。已执行：

- `npm run build`：成功生成 `lib/client.js`；
- `npm run check`：成功校验清单、资源、双语字典、预置配色对比度、令牌结构、水平导航分区、右侧面板收起时不绘制材质、状态机（壁纸选择、A/B 双层淡入淡出、轮播预加载与并发/迟到结果取消、轮播开关、组件覆盖、移除当前壁纸）、bundle 的 ModuleLoader 包装与导出；
- `scripts/render-check.mjs`：以 React 19.3.1 在 Node 端分别以中文和英文渲染主题 / 壁纸 / 背景效果 / 高级四个分区、空图库、30 张图的分页图库（验证只渲染 24 张并改用缩略图地址）、自定义配色、深色 + 液态玻璃 + 组件覆盖 + 导入进度、以及“已选壁纸但停用/准备下一张”状态，未出现 React 渲染错误或缺失翻译键。

真实界面中的玻璃视觉效果、与其他已安装插件的兼容性、首次加载时的样式穿插仍需在 DSH 中安装启用后确认。

## 许可

MIT
