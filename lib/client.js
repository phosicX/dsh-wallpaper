window.__ModuleLoader__.load({
  id: "dsh-wallpaper",
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
    var __create = Object.create;
    var __defProp = Object.defineProperty;
    var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames = Object.getOwnPropertyNames;
    var __getProtoOf = Object.getPrototypeOf;
    var __hasOwnProp = Object.prototype.hasOwnProperty;
    var __export = (target, all) => {
      for (var name in all)
        __defProp(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames(from))
          if (!__hasOwnProp.call(to, key) && key !== except)
            __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
      // If the importer is in node compatibility mode or this is not an ESM
      // file that has been converted to a CommonJS file using a Babel-
      // compatible transform (i.e. "__esModule" has not been set), then set
      // "default" to the CommonJS "module.exports" for node compatibility.
      isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
      mod
    ));
    var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

    // src/client/index.js
    var index_exports = {};
    __export(index_exports, {
      apply: () => apply,
      inject: () => inject
    });
    module.exports = __toCommonJS(index_exports);
    var React7 = __toESM(require("react"), 1);

    // src/client/i18n.js
    var NS = "dsh-wallpaper";
    var zh = {
      "section.title": "壁纸与主题",
      "nav.label": "分区导航",
      "nav.theme": "主题",
      "nav.wallpaper": "壁纸",
      "nav.effect": "背景效果",
      "nav.advanced": "高级",
      "page.intro": "为 DSH 选择纯色主题与图片/视频壁纸。亮暗模式仍由“设置 → 通用设置 → 外观”控制，这里只叠加配色、壁纸和面板材质。",
      "page.footerNote": "更改会立即生效并自动保存在当前浏览器；本地图片与视频保存在本机 IndexedDB，不会上传。",
      "page.resetAppearance": "重置外观设置",
      "page.resetAppearanceConfirm": "再次点击确认重置",
      "page.resetAppearanceHint": "重置主题与自定义配色、背景效果、按组件控制、壁纸显示方式与亮度、视频播放设置和轮播，并重新启用壁纸；保留壁纸库、当前壁纸及已生成的优化副本。",
      "preview.title": "实时预览",
      "preview.note": "预览可独立切换浅色和深色；实际界面跟随官方外观设置。",
      "preview.schemeLabel": "预览使用的明暗模式",
      "preview.light": "浅色",
      "preview.dark": "深色",
      "preview.closeSettings": "查看实际效果",
      "preview.meta": "主题：{theme} · 壁纸：{wallpaper} · 背景效果：{effect}",
      "preview.metaNoWallpaper": "主题：{theme} · 未选择壁纸",
      "preview.metaDisabled": "主题：{theme} · 壁纸：{wallpaper}（已停用）",
      "preview.videoBadge": "视频",
      "preview.sample.workspace": "工作区",
      "preview.sample.newSession": "新会话",
      "preview.sample.session": "示例会话",
      "preview.sample.chat": "对话",
      "preview.sample.trajectory": "轨迹",
      "preview.sample.assistant": "这是一段示例文字，用来检查背景上的可读性。",
      "preview.sample.user": "你好，DSH！",
      "preview.sample.composer": "输入消息…",
      "theme.heading": "主题",
      "theme.desc": "纯色配色方案叠加在官方浅色或深色主题之上，不替换官方主题，也不改变官方外观里的明暗选择。每套配色都同时包含浅色与深色版本。",
      "theme.copyToCustom": "以当前主题为起点自定义",
      "theme.customEditor": "自定义配色",
      "theme.scheme.light": "浅色版本",
      "theme.scheme.dark": "深色版本",
      "theme.field.bg": "背景",
      "theme.field.surface": "表面",
      "theme.field.sidebar": "侧栏",
      "theme.field.text": "正文",
      "theme.field.accent": "强调色",
      "theme.custom.contrast": "正文对比度（{scheme}）：背景 {bg}:1，表面 {surface}:1，侧栏 {sidebar}:1",
      "theme.custom.contrastLow": "对比度偏低（建议不低于 4.5:1），请调整正文色或背景色。",
      "theme.custom.contrastGood": "正文对比度充足。",
      "theme.custom.editing": "正在编辑：{scheme}（用上方预览切换浅色或深色版本）",
      "theme.custom.accentNote": "强调色用于链接、选中态和强调按钮；插件会自动把强调文字和按钮颜色调整到可读对比度。",
      "theme.custom.reset": "恢复官方配色",
      "theme.preset.official.name": "官方",
      "theme.preset.official.desc": "保留官方主题令牌：不覆盖任何颜色，只叠加壁纸与面板材质。",
      "theme.preset.paper.name": "宣纸",
      "theme.preset.paper.desc": "暖米色底，搭配赭红强调色。",
      "theme.preset.mist.name": "雾蓝",
      "theme.preset.mist.desc": "冷调蓝灰底，搭配清透蓝强调色。",
      "theme.preset.pine.name": "松石",
      "theme.preset.pine.desc": "青绿底色，搭配松石强调色。",
      "theme.preset.sakura.name": "樱霞",
      "theme.preset.sakura.desc": "柔粉底色，搭配莓红强调色。",
      "theme.preset.wisteria.name": "紫藤",
      "theme.preset.wisteria.desc": "淡紫底色，搭配藤紫强调色。",
      "theme.preset.moss.name": "苔绿",
      "theme.preset.moss.desc": "灰绿底色，搭配苔藓绿强调色。",
      "theme.preset.amber.name": "琥珀",
      "theme.preset.amber.desc": "暖棕底色，搭配琥珀强调色。",
      "theme.preset.custom.name": "自定义",
      "theme.preset.custom.desc": "自由搭配五个颜色，并分别保存浅色和深色版本。",
      "wallpaper.heading": "壁纸",
      "wallpaper.desc": "添加本地图片、视频、整个文件夹或图片/视频 URL。本地文件保存在当前浏览器的 IndexedDB，不会上传到网络。",
      "wallpaper.enable": "启用壁纸",
      "wallpaper.enableHint": "关闭后保留选择，界面恢复主题纯色。",
      "wallpaper.addFile": "添加图片或视频",
      "wallpaper.addFolder": "添加文件夹",
      "wallpaper.next": "下一张",
      "wallpaper.urlLabel": "图片或视频链接",
      "wallpaper.urlPlaceholder": "https://example.com/wallpaper.jpg 或 video.mp4",
      "wallpaper.addUrl": "添加 URL",
      "wallpaper.empty": "还没有壁纸",
      "wallpaper.emptyHint": "添加图片、视频或文件夹后，选择任意一个作为背景。",
      "wallpaper.libraryLoading": "正在读取壁纸库…",
      "wallpaper.count": "共 {count} 个，上限 {max} 个",
      "wallpaper.loadMore": "显示更多（已显示 {shown}/{total}）",
      "wallpaper.selectAria": "将 {name} 设为壁纸",
      "wallpaper.removeAria": "移除 {name}",
      "wallpaper.removeTitle": "移除",
      "wallpaper.removeConfirm": "确认移除",
      "wallpaper.currentBadge": "当前",
      "wallpaper.pickHint": "点击缩略图设为当前壁纸",
      "wallpaper.limitsHint": "单个图片最大 {imageMax} MB，单个视频最大 {videoMax} MB；壁纸库最多 {max} 个。",
      "wallpaper.cancelImport": "取消导入",
      "wallpaper.preparingNext": "正在准备下一个壁纸…",
      "wallpaper.broken": "无法显示缩略图",
      "wallpaper.fitLabel": "显示方式",
      "wallpaper.fit.cover": "填充",
      "wallpaper.fit.contain": "适应",
      "wallpaper.fit.tile": "平铺",
      "wallpaper.brightnessLabel": "壁纸亮度",
      "wallpaper.importing": "正在导入 {done}/{total}…",
      "wallpaper.urlChecking": "正在验证链接…",
      "wallpaper.slideshowHeading": "定时轮播",
      "wallpaper.slideshowEnable": "启用轮播",
      "wallpaper.slideshowEnableHint": "至少需要两张壁纸；按间隔自动切换，并淡入淡出。",
      "wallpaper.intervalLabel": "切换间隔",
      "wallpaper.interval.10": "10 秒",
      "wallpaper.interval.30": "30 秒",
      "wallpaper.interval.60": "1 分钟",
      "wallpaper.interval.300": "5 分钟",
      "wallpaper.interval.900": "15 分钟",
      "wallpaper.interval.1800": "30 分钟",
      "wallpaper.interval.3600": "1 小时",
      "wallpaper.shuffleLabel": "随机顺序",
      "wallpaper.transitionLabel": "过渡时长",
      "wallpaper.slideshowNeedTwo": "添加至少两张壁纸后才能启用轮播。",
      "wallpaper.clear": "清空壁纸库",
      "wallpaper.clearConfirm": "再次点击确认清空",
      "wallpaper.clearHint": "删除全部本地壁纸和链接，不可恢复。",
      "wallpaper.videoHeading": "视频播放",
      "wallpaper.videoDesc": "视频会循环、静音播放，并参与轮播。播放速度、分辨率上限和帧率上限对图库中的视频生效。",
      "wallpaper.videoSpeedLabel": "播放速度",
      "wallpaper.videoResolutionLabel": "分辨率上限",
      "wallpaper.videoResolution.original": "原始",
      "wallpaper.videoResolution.1080": "1080p",
      "wallpaper.videoResolution.720": "720p",
      "wallpaper.videoResolution.480": "480p",
      "wallpaper.videoFpsLabel": "帧率上限",
      "wallpaper.videoFps.original": "原始",
      "wallpaper.videoFps.30": "≤30 fps",
      "wallpaper.videoFps.24": "≤24 fps",
      "wallpaper.videoFps.15": "≤15 fps",
      "wallpaper.videoQualityHint": "分辨率按较短边计算，只会缩小、不会放大；帧率是上限，只会丢帧、不会补帧。选择较低的值后会为当前本地视频生成一份优化副本，原视频保留。生成会按视频实际时长实时进行，请保持窗口可见。",
      "wallpaper.videoRemoteHint": "视频 URL 受跨域限制，无法生成优化副本；分辨率与帧率选项对它不生效。",
      "wallpaper.videoOptimize": "生成优化副本",
      "wallpaper.optimizing": "正在生成优化副本… {percent}%",
      "wallpaper.cancelOptimize": "取消生成",
      "wallpaper.videoOptimized": "当前使用优化副本（{width}×{height}，原视频已保留）。",
      "wallpaper.videoBadge": "视频",
      "wallpaper.videoFallback": "视频壁纸",
      "effect.heading": "背景效果",
      "effect.desc": "选择壁纸后，界面面板会用所选材质覆盖壁纸。可调低不透明度让壁纸更明显，或调高不透明度以提高可读性。",
      "effect.inactive": "当前没有可显示的壁纸；启用并选择壁纸后，这些设置才会生效。",
      "effect.mode.none": "无",
      "effect.mode.frosted": "毛玻璃",
      "effect.mode.liquid": "液态玻璃",
      "effect.mode.solid": "纯色",
      "effect.modeHint.none": "不额外模糊：壁纸透过半透明纯色面板直接显示。",
      "effect.modeHint.frosted": "模糊面板背后的壁纸并提高饱和度，是默认的均衡效果。",
      "effect.modeHint.liquid": "更深的模糊与色彩，叠加高光、内描边和阴影。",
      "effect.modeHint.solid": "该组件保持主题纯色，不显示壁纸；可读性最高。",
      "effect.opacity": "面板不透明度",
      "effect.blur": "模糊",
      "effect.saturation": "饱和度",
      "effect.highlight": "高光",
      "effect.border": "内描边",
      "effect.shadow": "阴影",
      "effect.reset": "恢复当前效果推荐参数",
      "effect.opacityLow": "不透明度低于 50% 时，复杂壁纸上的正文可能难以看清；可提高不透明度，或在高级面板中为该区域选择“纯色”。",
      "effect.advancedNote": "高级面板可以单独覆盖每个组件的材质和参数。",
      "advanced.heading": "高级：按组件控制",
      "advanced.desc": "每个面板可以继承全局背景效果，也可以单独指定材质与参数。仅在启用壁纸时生效。",
      "advanced.overrideEnable": "单独控制此组件",
      "advanced.overrideHint": "关闭时继承全局“{mode}”效果。",
      "advanced.modeLabel": "材质",
      "advanced.tip.narrow": "顶栏和窗口栏都只覆盖一条窄区域：如果觉得壁纸被盖住了，把「模糊」调到 0、再把不透明度调低，就能直接看到下面的壁纸。",
      "advanced.inherit": "继承全局",
      "advanced.custom": "单独控制",
      "advanced.inheritsGlobal": "当前继承全局“{mode}”效果。",
      "advanced.reset": "恢复当前模式推荐参数",
      "advanced.component.sidebar": "侧栏",
      "advanced.component.header": "顶栏",
      "advanced.component.titlebar": "窗口栏",
      "advanced.component.content": "主内容区",
      "advanced.component.composer": "输入区",
      "advanced.component.rightbar": "右侧面板",
      "advanced.component.overlays": "菜单与弹窗",
      "advanced.componentDesc.sidebar": "左侧工作区、会话列表与会话操作区域。",
      "advanced.componentDesc.header": "会话顶栏与视图标签栏。",
      "advanced.componentDesc.titlebar": "Windows 顶部的标题条（窗口控制按钮所在的那一条）。它和顶栏默认共用全局效果，可在这里单独拆开。",
      "advanced.componentDesc.content": "中央主面板与对话内容背景；消息卡片保持可读底色。",
      "advanced.componentDesc.composer": "底部输入卡片。",
      "advanced.componentDesc.rightbar": "右侧工具面板。",
      "advanced.componentDesc.overlays": "下拉菜单、弹窗与会话设置窗口。菜单的模糊来自菜单材质层；弹窗通过遮罩层应用模糊，以免影响弹窗内的固定定位浮层。",
      "status.imported": "已导入 {added} 个壁纸。",
      "status.importedPartial": "已导入 {added} 个；跳过 {skipped} 个（重复、超过大小上限或超过 120 个上限），{failed} 个无法读取。",
      "status.limitReached": "壁纸库已达到 {max} 个上限。",
      "status.noImagesFound": "没有找到可添加的图片或视频文件。",
      "status.nothingImported": "没有导入壁纸（跳过 {skipped} 个：重复、超过大小上限或超过上限；{failed} 个无法读取）。",
      "status.importCancelled": "已取消导入：已导入 {added} 个，跳过 {skipped} 个，{failed} 个无法读取。",
      "status.removed": "已移除 {name}。",
      "status.dismiss": "关闭提示",
      "status.urlAdded": "已添加壁纸链接：{name}。",
      "status.urlInvalid": "链接无效，只支持 http:// 或 https:// 的图片或视频地址。",
      "status.urlFailed": "无法加载该链接，请确认它是浏览器可以直接播放的图片或视频地址。",
      "status.urlExists": "这个链接已经添加过了。",
      "status.saveFailed": "设置已生效，但保存到浏览器存储失败；刷新后可能恢复为旧设置。",
      "status.loadFailed": "读取壁纸库失败，可能是浏览器存储不可用。",
      "status.storageUnavailable": "浏览器存储不可用，无法保存这个壁纸。",
      "status.removeFailed": "已从当前列表移除，但浏览器存储删除失败；刷新后可能重新出现。",
      "status.imagesCleared": "已清空 {count} 个壁纸。",
      "status.imagesClearPartial": "已清空 {removed} 个，另有 {failed} 个未能从存储中删除。",
      "status.optimizeFailed": "生成优化副本失败，当前仍使用原视频。请确认视频可以正常播放、窗口在前台后重试。",
      "status.optimizeCancelled": "已取消生成优化副本，当前仍使用原视频。"
    };
    var en = {
      "section.title": "Wallpaper & theme",
      "nav.label": "Sections",
      "nav.theme": "Theme",
      "nav.wallpaper": "Wallpaper",
      "nav.effect": "Surface",
      "nav.advanced": "Advanced",
      "page.intro": "Choose a pure-color theme and image or video wallpaper for DSH. Light and dark mode still follow Settings → General → Appearance; this page only layers colors, wallpaper, and panel materials.",
      "page.footerNote": "Changes apply immediately and are saved in this browser. Local images and videos stay in IndexedDB on this device and are never uploaded.",
      "page.resetAppearance": "Reset appearance",
      "page.resetAppearanceConfirm": "Click again to reset",
      "page.resetAppearanceHint": "Resets the theme and custom palette, surface effects, per-component controls, wallpaper fit and brightness, video playback settings, and slideshow, and re-enables wallpaper. Keeps your wallpaper library, active wallpaper, and generated optimized copies.",
      "preview.title": "Live preview",
      "preview.note": "Preview light and dark independently; the real interface follows the official appearance setting.",
      "preview.schemeLabel": "Light or dark mode for the preview",
      "preview.light": "Light",
      "preview.dark": "Dark",
      "preview.closeSettings": "View live",
      "preview.meta": "Theme: {theme} · Wallpaper: {wallpaper} · Surface: {effect}",
      "preview.metaNoWallpaper": "Theme: {theme} · No wallpaper selected",
      "preview.metaDisabled": "Theme: {theme} · Wallpaper: {wallpaper} (off)",
      "preview.videoBadge": "Video",
      "preview.sample.workspace": "Workspace",
      "preview.sample.newSession": "New session",
      "preview.sample.session": "Sample session",
      "preview.sample.chat": "Chat",
      "preview.sample.trajectory": "Trajectory",
      "preview.sample.assistant": "Sample text for checking readability over the background.",
      "preview.sample.user": "Hello, DSH!",
      "preview.sample.composer": "Write a message…",
      "theme.heading": "Theme",
      "theme.desc": "Pure-color palettes layer over the official light or dark theme. They do not replace the official themes or change the official light/dark preference. Every palette includes a light and a dark version.",
      "theme.copyToCustom": "Customize from current theme",
      "theme.customEditor": "Custom palette",
      "theme.scheme.light": "Light version",
      "theme.scheme.dark": "Dark version",
      "theme.field.bg": "Background",
      "theme.field.surface": "Surface",
      "theme.field.sidebar": "Sidebar",
      "theme.field.text": "Text",
      "theme.field.accent": "Accent",
      "theme.custom.contrast": "Text contrast ({scheme}): background {bg}:1, surface {surface}:1, sidebar {sidebar}:1",
      "theme.custom.contrastLow": "Contrast is low (aim for at least 4.5:1). Adjust the text or background color.",
      "theme.custom.contrastGood": "Text contrast is comfortable.",
      "theme.custom.editing": "Editing: {scheme} (switch light or dark in the preview above)",
      "theme.custom.accentNote": "The accent colors links, selected states, and emphasis buttons. The plugin automatically adjusts accent text and filled button colors for readable contrast.",
      "theme.custom.reset": "Restore official colors",
      "theme.preset.official.name": "Official",
      "theme.preset.official.desc": "Keeps every official theme token untouched; only wallpaper and panel materials are layered.",
      "theme.preset.paper.name": "Rice paper",
      "theme.preset.paper.desc": "Warm paper tones with a burnt-sienna accent.",
      "theme.preset.mist.name": "Mist blue",
      "theme.preset.mist.desc": "Cool blue-grey tones with a clear blue accent.",
      "theme.preset.pine.name": "Pine teal",
      "theme.preset.pine.desc": "Quiet teal-grey tones with a turquoise accent.",
      "theme.preset.sakura.name": "Sakura",
      "theme.preset.sakura.desc": "Soft pink paper with a berry accent.",
      "theme.preset.wisteria.name": "Wisteria",
      "theme.preset.wisteria.desc": "Pale violet tones with a deep wisteria accent.",
      "theme.preset.moss.name": "Moss",
      "theme.preset.moss.desc": "Grey-green tones with a moss accent.",
      "theme.preset.amber.name": "Amber",
      "theme.preset.amber.desc": "Warm brown-paper tones with an amber accent.",
      "theme.preset.custom.name": "Custom",
      "theme.preset.custom.desc": "Mix five colors freely, with a separate light and dark version.",
      "wallpaper.heading": "Wallpaper",
      "wallpaper.desc": "Add local images, videos, a whole folder, or image/video URLs. Local files are stored in this browser’s IndexedDB and are never uploaded.",
      "wallpaper.enable": "Enable wallpaper",
      "wallpaper.enableHint": "Turning this off keeps your selection and restores the solid theme surfaces.",
      "wallpaper.addFile": "Add images or videos",
      "wallpaper.addFolder": "Add folder",
      "wallpaper.next": "Next image",
      "wallpaper.urlLabel": "Image or video URL",
      "wallpaper.urlPlaceholder": "https://example.com/wallpaper.jpg or video.mp4",
      "wallpaper.addUrl": "Add URL",
      "wallpaper.empty": "No wallpapers yet",
      "wallpaper.emptyHint": "Add images, videos, or a folder, then choose one as the background.",
      "wallpaper.libraryLoading": "Reading your wallpaper library…",
      "wallpaper.count": "{count} wallpapers, limit {max}",
      "wallpaper.loadMore": "Show more ({shown}/{total} shown)",
      "wallpaper.selectAria": "Use {name} as wallpaper",
      "wallpaper.removeAria": "Remove {name}",
      "wallpaper.removeTitle": "Remove",
      "wallpaper.removeConfirm": "Confirm remove",
      "wallpaper.currentBadge": "Current",
      "wallpaper.pickHint": "Click a thumbnail to make it the current wallpaper",
      "wallpaper.limitsHint": "Up to {imageMax} MB per image and {videoMax} MB per video; up to {max} wallpapers in the library.",
      "wallpaper.cancelImport": "Cancel import",
      "wallpaper.preparingNext": "Preparing the next wallpaper…",
      "wallpaper.broken": "Thumbnail unavailable",
      "wallpaper.fitLabel": "Fit",
      "wallpaper.fit.cover": "Cover",
      "wallpaper.fit.contain": "Contain",
      "wallpaper.fit.tile": "Tile",
      "wallpaper.brightnessLabel": "Wallpaper brightness",
      "wallpaper.importing": "Importing {done}/{total}…",
      "wallpaper.urlChecking": "Checking the URL…",
      "wallpaper.slideshowHeading": "Slideshow",
      "wallpaper.slideshowEnable": "Enable slideshow",
      "wallpaper.slideshowEnableHint": "Requires at least two wallpapers. Switches at the chosen interval with a smooth crossfade.",
      "wallpaper.intervalLabel": "Interval",
      "wallpaper.interval.10": "10 seconds",
      "wallpaper.interval.30": "30 seconds",
      "wallpaper.interval.60": "1 minute",
      "wallpaper.interval.300": "5 minutes",
      "wallpaper.interval.900": "15 minutes",
      "wallpaper.interval.1800": "30 minutes",
      "wallpaper.interval.3600": "1 hour",
      "wallpaper.shuffleLabel": "Shuffle",
      "wallpaper.transitionLabel": "Transition",
      "wallpaper.slideshowNeedTwo": "Add at least two wallpapers to enable the slideshow.",
      "wallpaper.clear": "Clear wallpaper library",
      "wallpaper.clearConfirm": "Click again to clear everything",
      "wallpaper.clearHint": "Deletes every local image and link permanently.",
      "wallpaper.videoHeading": "Video playback",
      "wallpaper.videoDesc": "Videos loop silently and take part in the slideshow. Playback speed, resolution cap, and frame-rate cap apply to videos in the library.",
      "wallpaper.videoSpeedLabel": "Playback speed",
      "wallpaper.videoResolutionLabel": "Resolution cap",
      "wallpaper.videoResolution.original": "Original",
      "wallpaper.videoResolution.1080": "1080p",
      "wallpaper.videoResolution.720": "720p",
      "wallpaper.videoResolution.480": "480p",
      "wallpaper.videoFpsLabel": "Frame-rate cap",
      "wallpaper.videoFps.original": "Original",
      "wallpaper.videoFps.30": "≤30 fps",
      "wallpaper.videoFps.24": "≤24 fps",
      "wallpaper.videoFps.15": "≤15 fps",
      "wallpaper.videoQualityHint": "Resolution is measured on the shorter side and only scales down, never up; frame rate is a cap that drops frames but never duplicates them. Choosing a lower value generates an optimized copy of the active local video and keeps the original. Generation runs in real time for the video’s duration, so keep the window visible.",
      "wallpaper.videoRemoteHint": "Video URLs are subject to cross-origin limits, so they cannot be re-encoded; the resolution and frame-rate options do not apply to them.",
      "wallpaper.videoOptimize": "Generate optimized copy",
      "wallpaper.optimizing": "Generating optimized copy… {percent}%",
      "wallpaper.cancelOptimize": "Cancel generation",
      "wallpaper.videoOptimized": "Using the optimized copy ({width}×{height}); the original video is kept.",
      "wallpaper.videoBadge": "Video",
      "wallpaper.videoFallback": "Video wallpaper",
      "effect.heading": "Surface effect",
      "effect.desc": "With a wallpaper enabled, interface panels cover it with the chosen material. Lower opacity lets more wallpaper show; raise it for better readability.",
      "effect.inactive": "There is no wallpaper to show. These settings apply once a wallpaper is enabled and selected.",
      "effect.mode.none": "None",
      "effect.mode.frosted": "Frosted",
      "effect.mode.liquid": "Liquid glass",
      "effect.mode.solid": "Solid",
      "effect.modeHint.none": "No extra blur: the wallpaper shows directly through translucent solid-color panels.",
      "effect.modeHint.frosted": "Blurs the wallpaper behind panels and lifts saturation. The balanced default.",
      "effect.modeHint.liquid": "Deeper blur and color, plus sheen, an inner edge, and a shadow.",
      "effect.modeHint.solid": "This component keeps a solid theme color and shows no wallpaper. Maximum readability.",
      "effect.opacity": "Panel opacity",
      "effect.blur": "Blur",
      "effect.saturation": "Saturation",
      "effect.highlight": "Sheen",
      "effect.border": "Inner edge",
      "effect.shadow": "Shadow",
      "effect.reset": "Restore recommended values for this effect",
      "effect.opacityLow": "Below 50% opacity, body text can become hard to read over busy wallpapers. Raise the opacity, or choose Solid for that area in the advanced panel.",
      "effect.advancedNote": "The advanced panel can override each component’s material and values independently.",
      "advanced.heading": "Advanced: per-component controls",
      "advanced.desc": "Each area can inherit the global surface effect or use its own material and values. Applies only while a wallpaper is enabled.",
      "advanced.overrideEnable": "Control this component separately",
      "advanced.overrideHint": "Off: inherit the global “{mode}” effect.",
      "advanced.modeLabel": "Material",
      "advanced.tip.narrow": "Header and window bar are thin strips. If your wallpaper seems hidden, set blur to 0 and then lower the opacity to see straight through.",
      "advanced.inherit": "Inherited",
      "advanced.custom": "Custom",
      "advanced.inheritsGlobal": "Currently inheriting the global “{mode}” effect.",
      "advanced.reset": "Restore recommended values for this mode",
      "advanced.component.sidebar": "Sidebar",
      "advanced.component.header": "Header",
      "advanced.component.titlebar": "Window bar",
      "advanced.component.content": "Main content",
      "advanced.component.composer": "Composer",
      "advanced.component.rightbar": "Right panel",
      "advanced.component.overlays": "Menus & dialogs",
      "advanced.componentDesc.sidebar": "Workspace list, session list, and session actions on the left.",
      "advanced.componentDesc.header": "Conversation header and view tabs.",
      "advanced.componentDesc.titlebar": "The Windows caption strip that carries the window controls. It follows the global effect by default and can be styled on its own here.",
      "advanced.componentDesc.content": "Central main panel and conversation background; message cards keep a readable fill.",
      "advanced.componentDesc.composer": "Bottom message composer card.",
      "advanced.componentDesc.rightbar": "Right-hand tool panel.",
      "advanced.componentDesc.overlays": "Dropdown menus, dialogs, and the settings window. Menu blur comes from each menu’s material layer; dialogs blur through their mask layer so fixed-position overlays inside them are not affected.",
      "status.imported": "Imported {added} wallpapers.",
      "status.importedPartial": "Imported {added}; skipped {skipped} (duplicate, over the size limit, or over the 120-item limit); {failed} could not be read.",
      "status.limitReached": "The wallpaper library has reached its limit of {max} items.",
      "status.noImagesFound": "No image or video files were found to add.",
      "status.nothingImported": "No wallpapers were imported (skipped {skipped}: duplicate, over the size limit, or over the limit; {failed} could not be read).",
      "status.importCancelled": "Import cancelled: imported {added}, skipped {skipped}, and {failed} could not be read.",
      "status.removed": "Removed {name}.",
      "status.dismiss": "Dismiss message",
      "status.urlAdded": "Added wallpaper URL: {name}.",
      "status.urlInvalid": "That link is not valid. Only http:// and https:// image or video URLs are supported.",
      "status.urlFailed": "Could not load that URL. Make sure it is an image or video address the browser can play directly.",
      "status.urlExists": "That URL is already in the library.",
      "status.saveFailed": "The setting is active, but saving to browser storage failed. A refresh may restore older settings.",
      "status.loadFailed": "Could not read the wallpaper library. Browser storage may be unavailable.",
      "status.storageUnavailable": "Browser storage is unavailable, so this wallpaper could not be saved.",
      "status.removeFailed": "Removed from the current list, but deleting from browser storage failed. It may reappear after a refresh.",
      "status.imagesCleared": "Cleared {count} wallpapers.",
      "status.imagesClearPartial": "Cleared {removed}; {failed} could not be removed from storage.",
      "status.optimizeFailed": "Could not generate the optimized copy; the original video is still playing. Make sure the video plays normally and the window is in the foreground, then retry.",
      "status.optimizeCancelled": "Optimized-copy generation was cancelled; the original video is still playing."
    };

    // src/client/palettes.js
    var OFFICIAL_PRESET_ID = "official";
    var CUSTOM_PRESET_ID = "custom";
    var PALETTE_FIELDS = Object.freeze(["bg", "surface", "sidebar", "text", "accent"]);
    var OFFICIAL_PALETTES = Object.freeze({
      light: Object.freeze({ bg: "#ffffff", surface: "#ffffff", sidebar: "#f9fafb", text: "#0f1115", accent: "#4176e6" }),
      dark: Object.freeze({ bg: "#151517", surface: "#232325", sidebar: "#1b1b1c", text: "#f9fafb", accent: "#7aaaff" })
    });
    var PRESETS = Object.freeze([
      Object.freeze({ id: "official", light: OFFICIAL_PALETTES.light, dark: OFFICIAL_PALETTES.dark }),
      Object.freeze({
        id: "paper",
        light: Object.freeze({ bg: "#f6f1e7", surface: "#fffdf7", sidebar: "#eee6d7", text: "#2b251c", accent: "#a9512b" }),
        dark: Object.freeze({ bg: "#191612", surface: "#24201a", sidebar: "#1e1a15", text: "#f3ecdf", accent: "#e0a26c" })
      }),
      Object.freeze({
        id: "mist",
        light: Object.freeze({ bg: "#eff4fa", surface: "#fbfdff", sidebar: "#e5edf7", text: "#142133", accent: "#2e66c9" }),
        dark: Object.freeze({ bg: "#0f1620", surface: "#182230", sidebar: "#121b26", text: "#e7eff9", accent: "#7fb4ff" })
      }),
      Object.freeze({
        id: "pine",
        light: Object.freeze({ bg: "#eef6f3", surface: "#fbfffd", sidebar: "#e1efeb", text: "#112623", accent: "#0d7f71" }),
        dark: Object.freeze({ bg: "#0d1716", surface: "#152321", sidebar: "#111e1c", text: "#e1f1ed", accent: "#56cbb8" })
      }),
      Object.freeze({
        id: "sakura",
        light: Object.freeze({ bg: "#fbf2f4", surface: "#fffafc", sidebar: "#f6e6ec", text: "#2d1a21", accent: "#bd3f70" }),
        dark: Object.freeze({ bg: "#1b1115", surface: "#28191f", sidebar: "#21151a", text: "#f8e8ee", accent: "#f08cb2" })
      }),
      Object.freeze({
        id: "wisteria",
        light: Object.freeze({ bg: "#f4f1fa", surface: "#fdfbff", sidebar: "#eae3f7", text: "#201934", accent: "#6845d0" }),
        dark: Object.freeze({ bg: "#14101e", surface: "#1f192e", sidebar: "#191426", text: "#ede7fa", accent: "#ad91ff" })
      }),
      Object.freeze({
        id: "moss",
        light: Object.freeze({ bg: "#f3f6ed", surface: "#fbfdf7", sidebar: "#e6ecdb", text: "#1d2616", accent: "#557523" }),
        dark: Object.freeze({ bg: "#131810", surface: "#1d2518", sidebar: "#171e13", text: "#e8f0de", accent: "#a4c66a" })
      }),
      Object.freeze({
        id: "amber",
        light: Object.freeze({ bg: "#fbf4e9", surface: "#fffdf7", sidebar: "#f4e7d3", text: "#2b2013", accent: "#a96215" }),
        dark: Object.freeze({ bg: "#1a150f", surface: "#261e15", sidebar: "#1f1811", text: "#f6ebda", accent: "#e3a55b" })
      })
    ]);
    var PRESET_IDS = Object.freeze(PRESETS.map((preset) => preset.id));
    var PRESET_BY_ID = Object.freeze(Object.fromEntries(PRESETS.map((preset) => [preset.id, preset])));
    var COMPONENT_IDS = Object.freeze(["sidebar", "header", "titlebar", "content", "composer", "rightbar", "overlays"]);
    var COMPONENT_COLOR_KEYS = Object.freeze({
      sidebar: "sidebar",
      header: "surface",
      // The Windows caption strip is filled by DSH with the sidebar colour.
      titlebar: "sidebar",
      content: "bg",
      composer: "surface",
      rightbar: "surface",
      overlays: "surface"
    });
    var EFFECT_MODES = Object.freeze(["none", "frosted", "liquid"]);
    var COMPONENT_EFFECT_MODES = Object.freeze(["solid", "none", "frosted", "liquid"]);
    var EFFECT_DEFAULTS = Object.freeze({
      solid: Object.freeze({ opacity: 1, blur: 0, saturation: 1, highlight: 0, border: 0, shadow: 0 }),
      none: Object.freeze({ opacity: 0.8, blur: 0, saturation: 1, highlight: 0, border: 0.16, shadow: 0.18 }),
      frosted: Object.freeze({ opacity: 0.78, blur: 18, saturation: 1.35, highlight: 0.12, border: 0.2, shadow: 0.26 }),
      liquid: Object.freeze({ opacity: 0.7, blur: 28, saturation: 1.65, highlight: 0.38, border: 0.3, shadow: 0.36 })
    });
    var EFFECT_RANGES = Object.freeze({
      opacity: Object.freeze({ min: 0.25, max: 1, step: 0.01 }),
      blur: Object.freeze({ min: 0, max: 40, step: 1 }),
      saturation: Object.freeze({ min: 1, max: 2.5, step: 0.05 }),
      highlight: Object.freeze({ min: 0, max: 1, step: 0.01 }),
      border: Object.freeze({ min: 0, max: 1, step: 0.01 }),
      shadow: Object.freeze({ min: 0, max: 1, step: 0.01 })
    });
    var PARAM_KEYS = Object.freeze(["opacity", "blur", "saturation", "highlight", "border", "shadow"]);
    function clamp(value, min, max) {
      return Math.min(max, Math.max(min, value));
    }
    function normalizeHex(value, fallback = "#000000") {
      if (typeof value !== "string") return fallback;
      const text = value.trim();
      if (/^#[0-9a-f]{6}$/i.test(text)) return text.toLowerCase();
      if (/^#[0-9a-f]{3}$/i.test(text)) {
        return `#${text[1]}${text[1]}${text[2]}${text[2]}${text[3]}${text[3]}`.toLowerCase();
      }
      return fallback;
    }
    function isHexColor(value) {
      return typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value.trim());
    }
    function hexToRgb(hex) {
      const value = normalizeHex(hex);
      return [
        Number.parseInt(value.slice(1, 3), 16),
        Number.parseInt(value.slice(3, 5), 16),
        Number.parseInt(value.slice(5, 7), 16)
      ];
    }
    function byteToHex(value) {
      return clamp(Math.round(value), 0, 255).toString(16).padStart(2, "0");
    }
    function rgbToHex(rgb) {
      return `#${byteToHex(rgb[0])}${byteToHex(rgb[1])}${byteToHex(rgb[2])}`;
    }
    function rgba(hex, alpha) {
      const [r, g, b] = hexToRgb(hex);
      const a = Number(clamp(alpha, 0, 1).toFixed(3));
      return `rgba(${r}, ${g}, ${b}, ${a})`;
    }
    function mix(a, b, amount) {
      const left = hexToRgb(a);
      const right = hexToRgb(b);
      const t = clamp(amount, 0, 1);
      return rgbToHex(left.map((value, index) => value + (right[index] - value) * t));
    }
    function relativeLuminance(hex) {
      const channels = hexToRgb(hex).map((value) => {
        const channel = value / 255;
        return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
    }
    function contrastRatio(a, b) {
      const light = Math.max(relativeLuminance(a), relativeLuminance(b));
      const dark = Math.min(relativeLuminance(a), relativeLuminance(b));
      return (light + 0.05) / (dark + 0.05);
    }
    function ensureContrast(foreground, background, minimum = 4.5) {
      let current = normalizeHex(foreground);
      for (let step = 0; step < 32 && contrastRatio(current, background) < minimum; step += 1) {
        const darker = mix(current, "#000000", 0.08);
        const lighter = mix(current, "#ffffff", 0.08);
        current = contrastRatio(darker, background) >= contrastRatio(lighter, background) ? darker : lighter;
      }
      return current;
    }
    function sanitizePalette(palette, fallback) {
      const base = fallback ?? OFFICIAL_PALETTES.light;
      const source = palette && typeof palette === "object" ? palette : {};
      const result = {};
      for (const field of PALETTE_FIELDS) result[field] = normalizeHex(source[field], base[field]);
      return result;
    }
    function clonePalettes(palettes) {
      return {
        light: { ...sanitizePalette(palettes?.light, OFFICIAL_PALETTES.light) },
        dark: { ...sanitizePalette(palettes?.dark, OFFICIAL_PALETTES.dark) }
      };
    }
    function defaultCustomPalettes() {
      return clonePalettes(OFFICIAL_PALETTES);
    }
    function resolvePreset(presetId) {
      return PRESET_BY_ID[presetId] ?? PRESET_BY_ID[OFFICIAL_PRESET_ID];
    }
    function resolvePalette(presetId, custom, scheme) {
      const mode = scheme === "dark" ? "dark" : "light";
      if (presetId === CUSTOM_PRESET_ID) {
        return sanitizePalette(custom?.[mode], OFFICIAL_PALETTES[mode]);
      }
      const preset = resolvePreset(presetId);
      return sanitizePalette(preset[mode], OFFICIAL_PALETTES[mode]);
    }
    function paletteContrast(palette) {
      const safe = sanitizePalette(palette, OFFICIAL_PALETTES.light);
      return {
        bg: contrastRatio(safe.text, safe.bg),
        surface: contrastRatio(safe.text, safe.surface),
        sidebar: contrastRatio(safe.text, safe.sidebar),
        minimum: Math.min(
          contrastRatio(safe.text, safe.bg),
          contrastRatio(safe.text, safe.surface),
          contrastRatio(safe.text, safe.sidebar)
        )
      };
    }
    function defaultEffectFor(mode) {
      return { mode, ...EFFECT_DEFAULTS[mode] ?? EFFECT_DEFAULTS.frosted };
    }
    function normalizeEffect(effect, fallbackMode = "frosted", allowSolid = false) {
      const allowed = allowSolid ? COMPONENT_EFFECT_MODES : EFFECT_MODES;
      const mode = allowed.includes(effect?.mode) ? effect.mode : fallbackMode;
      const defaults = EFFECT_DEFAULTS[mode] ?? EFFECT_DEFAULTS.frosted;
      const result = { mode };
      for (const key of PARAM_KEYS) {
        const range = EFFECT_RANGES[key];
        const value = Number(effect?.[key]);
        result[key] = Number.isFinite(value) ? clamp(value, range.min, range.max) : defaults[key];
      }
      return result;
    }
    function resolveEffect(settings, componentId) {
      const override = settings?.components?.[componentId];
      if (override && COMPONENT_EFFECT_MODES.includes(override.mode)) {
        return normalizeEffect(override, override.mode, true);
      }
      return normalizeEffect(settings?.effect, "frosted", false);
    }
    function componentColor(palette, componentId) {
      const key = COMPONENT_COLOR_KEYS[componentId] ?? "surface";
      return normalizeHex(palette?.[key], OFFICIAL_PALETTES.light[key]);
    }
    function fixed(value) {
      return Number(value.toFixed(3));
    }
    function resolveSurface(scheme, palette, effect, componentId) {
      const color = componentColor(palette, componentId);
      const normalized = normalizeEffect(effect, effect?.mode ?? "frosted", true);
      const mode = normalized.mode;
      if (mode === "solid") {
        const shadow = componentId === "composer" ? "var(--dsw-elevation-soft)" : componentId === "overlays" ? "var(--dsw-elevation-prominent)" : "none";
        return { background: color, filter: "none", boxShadow: shadow };
      }
      const alpha = normalized.opacity;
      const highlight = normalized.highlight;
      const rgb = hexToRgb(color);
      let background;
      if (mode === "liquid") {
        const sheen = (scheme === "dark" ? 0.18 : 0.44) * highlight;
        const accentPulse = 0.12 * highlight;
        const [ar, ag, ab] = hexToRgb(palette.accent);
        background = `linear-gradient(145deg, rgba(255, 255, 255, ${fixed(sheen)}) 0%, rgba(255, 255, 255, 0) 36%, rgba(255, 255, 255, 0) 66%, rgba(${ar}, ${ag}, ${ab}, ${fixed(accentPulse)}) 100%), rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${fixed(alpha)})`;
      } else {
        background = rgba(color, alpha);
      }
      const hasBlur = mode !== "none" && (normalized.blur > 0 || normalized.saturation > 1);
      const filter = hasBlur ? `blur(${fixed(normalized.blur)}px) saturate(${fixed(normalized.saturation)})` : "none";
      const layers = [];
      if (mode === "liquid" && highlight > 0) {
        layers.push(`inset 0 1px 0 rgba(255, 255, 255, ${fixed((scheme === "dark" ? 0.18 : 0.58) * highlight)})`);
      }
      if (normalized.border > 0) {
        const ring = rgba(palette.text, normalized.border);
        if (componentId === "content") {
          layers.push(`inset 1px 0 0 ${ring}`, `inset -1px 0 0 ${ring}`, `inset 0 -1px 0 ${ring}`);
        } else if (componentId === "header" || componentId === "titlebar") {
          layers.push(`inset 1px 0 0 ${ring}`, `inset -1px 0 0 ${ring}`);
        } else {
          layers.push(`inset 0 0 0 1px ${ring}`);
        }
      }
      if (normalized.shadow > 0 && componentId !== "titlebar") {
        layers.push(`0 10px 32px rgba(0, 0, 0, ${fixed((scheme === "dark" ? 0.5 : 0.18) * normalized.shadow)})`);
      }
      return { background, filter, boxShadow: layers.length > 0 ? layers.join(", ") : "none" };
    }
    function resolveMenuFill(scheme, palette, effect, componentId = "overlays") {
      const color = componentColor(palette, componentId);
      const normalized = normalizeEffect(effect, effect?.mode ?? "frosted", true);
      if (normalized.mode === "solid") return color;
      return rgba(color, normalized.opacity);
    }
    function buildPaletteTokens(palette) {
      const safe = sanitizePalette(palette, OFFICIAL_PALETTES.light);
      const { bg, surface, sidebar, text, accent } = safe;
      const secondary = mix(text, bg, 0.26);
      const tertiary = mix(text, bg, 0.44);
      const caption = mix(text, bg, 0.58);
      const accentText = ensureContrast(accent, surface, 4.5);
      const accentFill = ensureContrast(accent, "#ffffff", 4.5);
      const navActive = mix(sidebar, accent, 0.14);
      const surfaceHover = mix(surface, text, 0.04);
      const codeBg = mix(bg, text, 0.05);
      const codeBanner = mix(bg, text, 0.03);
      return {
        "--dsw-alias-bg-base": bg,
        "--dsw-alias-bg-document-preview": bg,
        "--dsw-alias-bg-layer-1": surface,
        "--dsw-alias-bg-layer-2": surface,
        "--dsw-alias-bg-layer-3": surface,
        "--dsw-alias-bg-module-platform": mix(bg, surface, 0.5),
        "--dsw-alias-bg-multi-select": mix(surface, text, 0.06),
        "--dsw-alias-bg-overlay": surface,
        "--dsw-alias-bg-skeleton": rgba(text, 0.06),
        "--dsw-alias-appearance-selected-fill": navActive,
        "--dsw-alias-appearance-selected-border": accentText,
        "--dsw-alias-card-fill": surface,
        "--dsw-alias-card-fill-hover": surfaceHover,
        "--dsw-alias-card-tile-fill": rgba(surface, 0.5),
        "--dsw-alias-button-elevated-fill": surface,
        "--dsw-alias-button-floating-fill": surface,
        "--dsw-alias-button-floating-hover": surfaceHover,
        "--dsw-alias-button-ghost-active-border": rgba(text, 0.32),
        "--dsw-alias-button-ghost-active-fill": rgba(text, 0.08),
        "--dsw-alias-button-ghost-active-hover": rgba(text, 0.12),
        "--dsw-alias-button-info-fill": accentFill,
        "--dsw-alias-button-info-hover": mix(accentFill, "#000000", 0.12),
        "--dsw-alias-border-l1": rgba(text, 0.06),
        "--dsw-alias-border-l2": rgba(text, 0.1),
        "--dsw-alias-border-l3": rgba(text, 0.14),
        "--dsw-alias-border-l4": rgba(text, 0.18),
        "--dsw-alias-border-selected": accentText,
        "--dsw-alias-interactive-bg-hover": rgba(text, 0.06),
        "--dsw-alias-interactive-bg-hover-accent": rgba(accent, 0.14),
        "--dsw-alias-interactive-bg-hover-solid": mix(surface, text, 0.05),
        "--dsw-alias-interactive-bg-active": rgba(text, 0.1),
        "--dsw-alias-label-caption": caption,
        "--dsw-alias-label-deep-diving": mix(accentText, text, 0.35),
        "--dsw-alias-label-deep-diving-shimmer": mix(accent, text, 0.55),
        "--dsw-alias-label-dimmed": rgba(text, 0.25),
        "--dsw-alias-label-primary": text,
        "--dsw-alias-label-primary-bluish": text,
        "--dsw-alias-label-primary-dimmed": text,
        "--dsw-alias-label-secondary": secondary,
        "--dsw-alias-label-tertiary": tertiary,
        "--dsw-alias-link": accentText,
        "--dsw-alias-markdown-code-block": codeBg,
        "--dsw-alias-markdown-code-block-banner": codeBanner,
        "--dsw-alias-markdown-code-segment-selected": mix(surface, text, 0.08),
        "--dsw-alias-markdown-code-segment-unselected": mix(bg, text, 0.04),
        "--dsw-alias-markdown-inline-code": mix(bg, text, 0.06),
        "--dsw-alias-markdown-tag": mix(bg, text, 0.05),
        "--dsw-alias-menu-group-header-fill": rgba(surface, 0.95),
        "--dsw-alias-scrollbar-bg-l1": rgba(text, 0.18),
        "--dsw-alias-scrollbar-bg-l2": rgba(text, 0.24),
        "--dsw-alias-scrollbar-hover-l1": rgba(text, 0.3),
        "--dsw-alias-scrollbar-hover-l2": rgba(text, 0.36),
        "--dsw-alias-state-business-primary": accentText,
        "--dsw-alias-state-business-tertiary": mix(bg, accent, 0.15),
        "--dsw-alias-brand-primary-new-colorprimary-new-color": accentText,
        "--dsw-menu-surface-fill": rgba(surface, 0.94),
        "--dsw-specific-menu": rgba(surface, 0.94),
        "--dsw-specific-bubble": mix(surface, accent, 0.08),
        "--dsw-specific-bubble-highlight": mix(surface, accent, 0.25),
        "--dsw-specific-guide-hero": mix(surface, text, 0.12),
        "--dsw-specific-input-major": surface,
        "--dsw-specific-selector": surfaceHover,
        "--dsw-specific-sidebar-fill": sidebar,
        "--dsw-specific-sidebar-nav-item-active": navActive,
        "--dsw-specific-sidebar-nav-item-active-accent": mix(surface, accent, 0.2),
        "--dsw-specific-tip": mix(surface, text, 0.03)
      };
    }

    // src/client/db.js
    var DB_NAME = "dsh-wallpaper";
    var DB_VERSION = 1;
    var STORE_NAME = "images";
    var opening = null;
    function openDb() {
      if (opening) return opening;
      opening = new Promise((resolve, reject) => {
        if (typeof indexedDB === "undefined") {
          reject(new Error("IndexedDB is unavailable in this window"));
          return;
        }
        let request;
        try {
          request = indexedDB.open(DB_NAME, DB_VERSION);
        } catch (error) {
          reject(error);
          return;
        }
        request.onupgradeneeded = () => {
          const database = request.result;
          if (!database.objectStoreNames.contains(STORE_NAME)) {
            database.createObjectStore(STORE_NAME, { keyPath: "id" });
          }
        };
        request.onsuccess = () => {
          const database = request.result;
          database.onversionchange = () => {
            database.close();
          };
          resolve(database);
        };
        request.onerror = () => {
          reject(request.error ?? new Error("Could not open the wallpaper store"));
        };
        request.onblocked = () => {
          reject(new Error("The wallpaper store is blocked by another window"));
        };
      }).catch((error) => {
        opening = null;
        throw error;
      });
      return opening;
    }
    function requestResult(request) {
      return new Promise((resolve, reject) => {
        request.onsuccess = () => {
          resolve(request.result);
        };
        request.onerror = () => {
          reject(request.error ?? new Error("Wallpaper store request failed"));
        };
      });
    }
    async function withStore(mode, operation) {
      const database = await openDb();
      return new Promise((resolve, reject) => {
        let transaction;
        try {
          transaction = database.transaction(STORE_NAME, mode);
        } catch (error) {
          reject(error);
          return;
        }
        let result;
        transaction.oncomplete = () => {
          resolve(result);
        };
        transaction.onabort = () => {
          reject(transaction.error ?? new Error("Wallpaper store transaction aborted"));
        };
        transaction.onerror = () => {
          reject(transaction.error ?? new Error("Wallpaper store transaction failed"));
        };
        try {
          result = operation(transaction.objectStore(STORE_NAME));
        } catch (error) {
          try {
            transaction.abort();
          } catch {
          }
          reject(error);
        }
      });
    }
    async function listRecords() {
      return withStore("readonly", (store) => requestResult(store.getAll()));
    }
    async function getRecord(id) {
      return withStore("readonly", (store) => requestResult(store.get(id)));
    }
    async function putRecord(record) {
      return withStore("readwrite", (store) => requestResult(store.put(record)));
    }
    async function deleteRecord(id) {
      return withStore("readwrite", (store) => requestResult(store.delete(id)));
    }

    // src/client/video.js
    var VIDEO_EXTENSION = /\.(mp4|m4v|mov|webm|ogv|ogg|mkv)$/i;
    var MAX_VIDEO_BYTES = 300 * 1024 * 1024;
    var VIDEO_PREVIEW_MAX_SIDE = 480;
    var VIDEO_PREVIEW_QUALITY = 0.72;
    var RECORDER_MIME_TYPES = [
      "video/webm;codecs=vp9",
      "video/webm;codecs=vp8",
      "video/webm"
    ];
    function even(value) {
      return Math.max(2, Math.round(value / 2) * 2);
    }
    function evenFloor(value) {
      return Math.max(2, Math.floor(value / 2) * 2);
    }
    function abortError() {
      if (typeof DOMException === "function") {
        return new DOMException("The video operation was aborted", "AbortError");
      }
      return Object.assign(new Error("The video operation was aborted"), { name: "AbortError" });
    }
    function looksLikeVideoName(name) {
      return VIDEO_EXTENSION.test(String(name ?? ""));
    }
    function looksLikeVideoFile(file) {
      const type = typeof file?.type === "string" ? file.type : "";
      const name = typeof file?.name === "string" ? file.name : "";
      return type.startsWith("video/") || looksLikeVideoName(name);
    }
    function videoQualityKey(video) {
      const maxResolution = Number(video?.maxResolution) || 0;
      const maxFps = Number(video?.maxFps) || 0;
      return `${maxResolution}|${maxFps}`;
    }
    function hasMatchingOptimizedCopy(image, video) {
      if (!image || image.media !== "video") return false;
      if (!image.optimizedSrc || !image.optimized) return false;
      const key = videoQualityKey(video);
      return `${Number(image.optimized.maxResolution) || 0}|${Number(image.optimized.maxFps) || 0}` === key;
    }
    function resolveVideoSrc(image, video) {
      if (!image || image.media !== "video") return null;
      return hasMatchingOptimizedCopy(image, video) ? image.optimizedSrc : image.src;
    }
    function videoOptimizationApplies(image, video) {
      if (!image || image.media !== "video" || image.kind === "url") return false;
      const resolution = Number(video?.maxResolution) || 0;
      const fps = Number(video?.maxFps) || 0;
      if (resolution <= 0 && fps <= 0) return false;
      const shortSide = Math.min(Number(image.width) || 0, Number(image.height) || 0);
      const resolutionApplies = resolution > 0 && (shortSide === 0 || resolution < shortSide);
      return resolutionApplies || fps > 0;
    }
    function chooseVideoSize(width, height, targetShortSide) {
      const sourceWidth = Math.max(1, Math.round(Number(width) || 0));
      const sourceHeight = Math.max(1, Math.round(Number(height) || 0));
      const requested = Number(targetShortSide) || 0;
      const shortSide = Math.min(sourceWidth, sourceHeight);
      if (requested <= 0 || shortSide <= requested) {
        return {
          width: sourceWidth % 2 === 0 ? sourceWidth : evenFloor(sourceWidth),
          height: sourceHeight % 2 === 0 ? sourceHeight : evenFloor(sourceHeight),
          scaled: false
        };
      }
      const scale = requested / shortSide;
      return {
        width: even(sourceWidth * scale),
        height: even(sourceHeight * scale),
        scaled: true
      };
    }
    function chooseVideoBitrate(width, height, fpsLimit) {
      const fps = Number(fpsLimit) > 0 ? Number(fpsLimit) : 30;
      const bits = Math.round(Math.max(1, width) * Math.max(1, height) * 0.06 * fps);
      return Math.min(6e6, Math.max(4e5, bits));
    }
    function videoElement(src, crossOrigin) {
      const video = document.createElement("video");
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      video.preload = "auto";
      video.loop = false;
      video.setAttribute("muted", "");
      video.setAttribute("playsinline", "");
      if (crossOrigin) video.crossOrigin = "anonymous";
      if (src != null) video.src = src;
      return video;
    }
    function releaseVideo(video) {
      try {
        video.pause();
      } catch {
      }
      video.removeAttribute("src");
      try {
        video.load();
      } catch {
      }
    }
    function waitForEvent(target, event, timeoutMs, message) {
      return new Promise((resolve, reject) => {
        let timer = 0;
        const cleanup = () => {
          clearTimeout(timer);
          target.removeEventListener(event, onEvent);
          target.removeEventListener("error", onError);
        };
        const onEvent = () => {
          cleanup();
          resolve();
        };
        const onError = () => {
          cleanup();
          reject(new Error(message));
        };
        timer = setTimeout(() => {
          cleanup();
          reject(new Error(message));
        }, timeoutMs);
        target.addEventListener(event, onEvent, { once: true });
        target.addEventListener("error", onError, { once: true });
      });
    }
    async function waitForLoadedData(video, timeoutMs, message) {
      if (video.readyState >= 2) return;
      await waitForEvent(video, "loadeddata", timeoutMs, message);
    }
    async function resolveVideoDuration(video, timeoutMs = 4e3) {
      if (Number.isFinite(video.duration) && video.duration > 0) return video.duration;
      const found = await new Promise((resolve) => {
        let settled = false;
        const finish = () => {
          if (settled) return;
          if (Number.isFinite(video.duration)) {
            settled = true;
            clearTimeout(timer);
            video.removeEventListener("durationchange", finish);
            video.removeEventListener("timeupdate", finish);
            resolve(true);
          }
        };
        const timer = setTimeout(() => {
          if (settled) return;
          settled = true;
          video.removeEventListener("durationchange", finish);
          video.removeEventListener("timeupdate", finish);
          resolve(false);
        }, timeoutMs);
        video.addEventListener("durationchange", finish);
        video.addEventListener("timeupdate", finish);
        try {
          video.currentTime = 1e101;
        } catch {
        }
      });
      if (!found || !Number.isFinite(video.duration)) return 0;
      const duration = video.duration;
      try {
        const seeked = waitForEvent(video, "seeked", 2e3, "Reset seek timed out");
        video.currentTime = 0;
        await seeked.catch(() => {
        });
      } catch {
      }
      return duration;
    }
    async function capturePoster(video, width, height, duration, maxSide, quality) {
      await waitForLoadedData(video, 1e4, "Video did not produce a frame");
      const naturalWidth = video.videoWidth || width;
      const naturalHeight = video.videoHeight || height;
      if (!naturalWidth || !naturalHeight) throw new Error("Video has no picture");
      const scale = Math.min(1, maxSide / Math.max(naturalWidth, naturalHeight));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(naturalHeight * scale));
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Canvas is unavailable");
      const seconds = Number.isFinite(duration) ? duration : 0;
      const targetTime = seconds > 0.25 ? Math.min(Math.max(0.1, seconds * 0.1), Math.max(0.1, seconds - 0.05)) : 0;
      if (targetTime > 0.05 && Math.abs(video.currentTime - targetTime) > 0.01) {
        const seeked = waitForEvent(video, "seeked", 8e3, "Video seek timed out");
        try {
          video.currentTime = targetTime;
        } catch {
        }
        try {
          await seeked;
        } catch {
        }
      }
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise((resolve) => {
        try {
          canvas.toBlob((value) => {
            resolve(value);
          }, "image/jpeg", quality);
        } catch {
          resolve(null);
        }
      });
      canvas.width = 0;
      canvas.height = 0;
      return blob instanceof Blob && blob.size > 0 ? blob : null;
    }
    async function inspectVideo(src, options = {}) {
      if (typeof document === "undefined") throw new Error("Video inspection requires a browser");
      const {
        thumbnail = true,
        crossOrigin = false,
        maxSide = VIDEO_PREVIEW_MAX_SIDE,
        quality = VIDEO_PREVIEW_QUALITY,
        timeoutMs = 15e3,
        resolveDuration = false
      } = options;
      const video = videoElement(null, crossOrigin);
      video.preload = thumbnail ? "auto" : "metadata";
      try {
        const metadata = await new Promise((resolve, reject) => {
          let settled = false;
          let timer = 0;
          const finish = (value, error) => {
            if (settled) return;
            settled = true;
            clearTimeout(timer);
            video.removeEventListener("loadedmetadata", onReady);
            video.removeEventListener("error", onError);
            if (error) reject(error);
            else resolve(value);
          };
          const onReady = () => {
            const width = Number(video.videoWidth) || 0;
            const height = Number(video.videoHeight) || 0;
            const duration = Number.isFinite(video.duration) ? video.duration : 0;
            if (!width || !height) {
              finish(null, new Error("Video has no picture"));
              return;
            }
            finish({ width, height, duration });
          };
          const onError = () => {
            finish(null, new Error("Video could not be decoded"));
          };
          timer = setTimeout(() => {
            finish(null, new Error("Video loading timed out"));
          }, timeoutMs);
          video.addEventListener("loadedmetadata", onReady, { once: true });
          video.addEventListener("error", onError, { once: true });
          video.src = src;
        });
        if (resolveDuration && !(metadata.duration > 0)) {
          metadata.duration = await resolveVideoDuration(video);
        }
        let thumb = null;
        if (thumbnail) {
          try {
            thumb = await capturePoster(video, metadata.width, metadata.height, metadata.duration, maxSide, quality);
          } catch {
            thumb = null;
          }
        }
        return { ...metadata, thumb };
      } finally {
        releaseVideo(video);
      }
    }
    function preloadVideo(src, timeoutMs = 1e4) {
      if (typeof document === "undefined" || typeof src !== "string" || src === "") {
        return Promise.resolve();
      }
      const video = videoElement(src, false);
      video.preload = "metadata";
      return new Promise((resolve) => {
        let settled = false;
        let timer = 0;
        const finish = () => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          video.removeEventListener("loadedmetadata", finish);
          video.removeEventListener("error", finish);
          releaseVideo(video);
          resolve();
        };
        timer = setTimeout(finish, timeoutMs);
        video.addEventListener("loadedmetadata", finish, { once: true });
        video.addEventListener("error", finish, { once: true });
        video.load();
      });
    }
    function hiddenVideo(src) {
      const video = videoElement(src, false);
      video.style.position = "fixed";
      video.style.left = "-10000px";
      video.style.top = "0";
      video.style.width = "2px";
      video.style.height = "2px";
      video.style.opacity = "0.01";
      video.style.pointerEvents = "none";
      video.style.zIndex = "-1";
      return video;
    }
    function chooseRecorder(stream, mimeTypes, bitrate) {
      for (const mimeType of mimeTypes) {
        if (!MediaRecorder.isTypeSupported(mimeType)) continue;
        try {
          return {
            mimeType,
            recorder: new MediaRecorder(stream, { mimeType, videoBitsPerSecond: bitrate })
          };
        } catch {
        }
      }
      return null;
    }
    async function transcodeVideo(options) {
      const {
        src,
        width,
        height,
        duration,
        maxResolution = 0,
        maxFps = 0,
        signal,
        onProgress
      } = options;
      if (typeof document === "undefined" || typeof window === "undefined") {
        throw new Error("Video conversion requires a browser");
      }
      if (typeof MediaRecorder === "undefined") throw new Error("MediaRecorder is unavailable");
      if (signal?.aborted) throw abortError();
      const video = hiddenVideo(src);
      document.body.appendChild(video);
      let stream = null;
      let recorder = null;
      let mimeType = "";
      let aborted = false;
      let playbackSettled = false;
      let resolvePlayback = () => {
      };
      let rejectPlayback = () => {
      };
      let terminatePlayback = () => {
      };
      let frameInterval = 0;
      let frameRequest = 0;
      let cleanupNeeded = true;
      const cleanup = () => {
        if (!cleanupNeeded) return;
        cleanupNeeded = false;
        if (frameInterval) clearInterval(frameInterval);
        frameInterval = 0;
        if (typeof video.cancelVideoFrameCallback === "function" && frameRequest) {
          try {
            video.cancelVideoFrameCallback(frameRequest);
          } catch {
          }
        }
        frameRequest = 0;
        signal?.removeEventListener("abort", onAbort);
        try {
          video.pause();
        } catch {
        }
        if (recorder && recorder.state !== "inactive") {
          try {
            recorder.stop();
          } catch {
          }
        }
        releaseVideo(video);
        if (video.isConnected) video.remove();
        if (stream) {
          try {
            stream.getTracks().forEach((track) => track.stop());
          } catch {
          }
        }
      };
      const playback = new Promise((resolve, reject) => {
        resolvePlayback = () => {
          if (playbackSettled) return;
          playbackSettled = true;
          resolve();
        };
        rejectPlayback = (error) => {
          if (playbackSettled) return;
          playbackSettled = true;
          reject(error);
        };
      });
      const onAbort = () => {
        aborted = true;
        terminatePlayback(abortError());
      };
      terminatePlayback = (error) => {
        rejectPlayback(error);
      };
      try {
        video.addEventListener("error", () => {
          rejectPlayback(video.error ?? new Error("Video playback failed"));
        }, { once: true });
        video.addEventListener("ended", () => {
          resolvePlayback();
        }, { once: true });
        signal?.addEventListener("abort", onAbort, { once: true });
        await waitForLoadedData(video, 15e3, "Video did not produce a frame");
        const sourceWidth = video.videoWidth || width;
        const sourceHeight = video.videoHeight || height;
        const size = chooseVideoSize(sourceWidth, sourceHeight, maxResolution);
        let sourceDuration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : Number(duration) || 0;
        if (!(sourceDuration > 0)) {
          sourceDuration = await resolveVideoDuration(video);
          if (sourceDuration > 0) {
            try {
              video.currentTime = 0;
            } catch {
            }
          }
        }
        const fpsLimit = Number(maxFps) > 0 ? Number(maxFps) : 0;
        const bitrate = chooseVideoBitrate(size.width, size.height, fpsLimit);
        const canvas = document.createElement("canvas");
        canvas.width = size.width;
        canvas.height = size.height;
        const context = canvas.getContext("2d");
        if (!context) throw new Error("Canvas is unavailable");
        const canRequestFrames = typeof HTMLCanvasElement.prototype.captureStream === "function";
        if (!canRequestFrames) throw new Error("Canvas capture is unavailable");
        stream = canvas.captureStream(0);
        let track = stream.getVideoTracks()[0];
        const canRequestOneFrame = typeof track?.requestFrame === "function";
        if (!canRequestOneFrame) {
          try {
            stream.getTracks().forEach((entry) => entry.stop());
          } catch {
          }
          stream = canvas.captureStream(fpsLimit || 30);
          track = stream.getVideoTracks()[0];
        }
        const chosen = chooseRecorder(stream, RECORDER_MIME_TYPES, bitrate);
        if (chosen === null) throw new Error("No supported video recording format");
        recorder = chosen.recorder;
        mimeType = chosen.mimeType;
        const chunks = [];
        recorder.addEventListener("dataavailable", (event) => {
          if (event.data instanceof Blob && event.data.size > 0) chunks.push(event.data);
        });
        recorder.addEventListener("error", (event) => {
          terminatePlayback(event.error ?? new Error("Video recording failed"));
        });
        recorder.addEventListener("stop", () => {
          resolvePlayback();
        }, { once: true });
        let firstFrame = true;
        let lastEmitted = -Infinity;
        let lastProgressAt = -Infinity;
        const minGap = fpsLimit > 0 ? 1 / fpsLimit - 4e-3 : 0;
        const drawCurrentFrame = (mediaTime) => {
          if (aborted) return;
          const time = Number.isFinite(mediaTime) ? mediaTime : video.currentTime;
          if (firstFrame || minGap <= 0 || time - lastEmitted >= minGap) {
            try {
              context.drawImage(video, 0, 0, canvas.width, canvas.height);
              if (canRequestOneFrame) track.requestFrame();
            } catch (error) {
              terminatePlayback(error);
              return;
            }
            firstFrame = false;
            lastEmitted = time;
          }
          if (typeof onProgress === "function" && (lastProgressAt < 0 || time - lastProgressAt >= 0.15 || time >= sourceDuration - 0.05)) {
            lastProgressAt = time;
            try {
              onProgress(time, sourceDuration);
            } catch {
            }
          }
        };
        const tick = (_now, metadata) => {
          if (aborted || playbackSettled) return;
          drawCurrentFrame(metadata?.mediaTime);
          if (typeof video.requestVideoFrameCallback === "function") {
            frameRequest = video.requestVideoFrameCallback(tick);
          }
        };
        recorder.start(1e3);
        if (typeof video.requestVideoFrameCallback === "function") {
          frameRequest = video.requestVideoFrameCallback(tick);
        } else {
          const interval = 1e3 / (fpsLimit || 30);
          frameInterval = setInterval(() => {
            drawCurrentFrame(video.currentTime);
          }, interval);
        }
        try {
          await video.play();
        } catch (error) {
          terminatePlayback(error);
        }
        await playback;
        if (aborted) throw abortError();
        if (recorder.state !== "inactive") {
          const stopped = new Promise((resolve) => {
            recorder.addEventListener("stop", () => {
              resolve();
            }, { once: true });
          });
          try {
            recorder.stop();
          } catch {
          }
          await Promise.race([stopped, new Promise((resolve) => setTimeout(resolve, 2e3))]);
        }
        if (aborted) throw abortError();
        if (chunks.length === 0) throw new Error("The converted video was empty");
        const blob = new Blob(chunks, { type: mimeType });
        if (blob.size === 0) throw new Error("The converted video was empty");
        return {
          blob,
          width: canvas.width,
          height: canvas.height,
          duration: sourceDuration,
          maxFps: fpsLimit,
          mimeType
        };
      } catch (error) {
        if (aborted) throw abortError();
        throw error;
      } finally {
        cleanup();
      }
    }

    // src/client/store.js
    var STORAGE_KEY = "dsh-wallpaper.settings.v1";
    var MAX_IMAGES = 120;
    var MAX_FILE_BYTES = 25 * 1024 * 1024;
    var MAX_URL_LENGTH = 4096;
    var VIDEO_RATE_RANGE = Object.freeze({ min: 0.25, max: 3, step: 0.05 });
    var VIDEO_RESOLUTIONS = Object.freeze([1080, 720, 480]);
    var VIDEO_FPS_LIMITS = Object.freeze([30, 24, 15]);
    var SLIDESHOW_INTERVALS = Object.freeze([10, 30, 60, 300, 900, 1800, 3600]);
    var TRANSITION_RANGE = Object.freeze({ min: 200, max: 2e3, step: 100 });
    var BRIGHTNESS_RANGE = Object.freeze({ min: 0.6, max: 1.3, step: 0.05 });
    var FIT_VALUES = Object.freeze(["cover", "contain", "tile"]);
    var UI_TABS = Object.freeze(["theme", "wallpaper", "effect", "advanced"]);
    var THUMB_MAX_SIDE = 480;
    var THUMB_QUALITY = 0.72;
    var GALLERY_PAGE_SIZE = 24;
    var IMAGE_EXTENSION = /\.(avif|bmp|gif|ico|jpe?g|png|svg|webp)$/i;
    var EMPTY_LAYERS = Object.freeze({
      a: Object.freeze({ url: null, opacity: 0 }),
      b: Object.freeze({ url: null, opacity: 0 })
    });
    function freshLayers() {
      return { a: { url: null, opacity: 0 }, b: { url: null, opacity: 0 } };
    }
    function defaultSettings() {
      return {
        version: 1,
        theme: {
          presetId: OFFICIAL_PRESET_ID,
          custom: defaultCustomPalettes()
        },
        wallpaper: {
          enabled: true,
          activeId: null,
          fit: "cover",
          brightness: 1,
          video: { playbackRate: 1, maxResolution: 0, maxFps: 0 },
          slideshow: { enabled: false, intervalSec: 30, shuffle: true, transitionMs: 900 }
        },
        effect: defaultEffectFor("frosted"),
        components: {},
        ui: { tab: "theme" }
      };
    }
    function nearestInterval(value) {
      const number = Number(value);
      if (!Number.isFinite(number)) return 30;
      return SLIDESHOW_INTERVALS.reduce((best, candidate) => Math.abs(candidate - number) < Math.abs(best - number) ? candidate : best);
    }
    function booleanOr(value, fallback) {
      return typeof value === "boolean" ? value : fallback;
    }
    function cleanPlaybackRate(value) {
      const number = Number(value);
      if (!Number.isFinite(number)) return 1;
      const clamped = clamp(number, VIDEO_RATE_RANGE.min, VIDEO_RATE_RANGE.max);
      const stepped = Math.round(clamped / VIDEO_RATE_RANGE.step) * VIDEO_RATE_RANGE.step;
      return Math.round(stepped * 100) / 100;
    }
    function normalizeSettings(raw) {
      const base = defaultSettings();
      const source = raw && typeof raw === "object" ? raw : {};
      const theme = source.theme && typeof source.theme === "object" ? source.theme : {};
      const presetId = theme.presetId === CUSTOM_PRESET_ID || PRESET_IDS.includes(theme.presetId) ? theme.presetId : OFFICIAL_PRESET_ID;
      const wallpaper = source.wallpaper && typeof source.wallpaper === "object" ? source.wallpaper : {};
      const slideshow = wallpaper.slideshow && typeof wallpaper.slideshow === "object" ? wallpaper.slideshow : {};
      const video = wallpaper.video && typeof wallpaper.video === "object" ? wallpaper.video : {};
      const videoResolution = Number(video.maxResolution);
      const videoFps = Number(video.maxFps);
      const effect = source.effect && typeof source.effect === "object" ? source.effect : {};
      const components = {};
      if (source.components && typeof source.components === "object") {
        for (const id of COMPONENT_IDS) {
          const override = source.components[id];
          if (override && typeof override === "object" && COMPONENT_EFFECT_MODES.includes(override.mode)) {
            components[id] = normalizeEffect(override, override.mode, true);
          }
        }
      }
      const brightness = Number(wallpaper.brightness);
      return {
        version: 1,
        theme: {
          presetId,
          custom: {
            light: { ...sanitizePalette(theme.custom?.light, base.theme.custom.light) },
            dark: { ...sanitizePalette(theme.custom?.dark, base.theme.custom.dark) }
          }
        },
        wallpaper: {
          enabled: booleanOr(wallpaper.enabled, base.wallpaper.enabled),
          activeId: typeof wallpaper.activeId === "string" && wallpaper.activeId !== "" ? wallpaper.activeId : null,
          fit: FIT_VALUES.includes(wallpaper.fit) ? wallpaper.fit : base.wallpaper.fit,
          brightness: Number.isFinite(brightness) ? clamp(brightness, BRIGHTNESS_RANGE.min, BRIGHTNESS_RANGE.max) : base.wallpaper.brightness,
          video: {
            playbackRate: cleanPlaybackRate(video.playbackRate),
            maxResolution: VIDEO_RESOLUTIONS.includes(videoResolution) ? videoResolution : 0,
            maxFps: VIDEO_FPS_LIMITS.includes(videoFps) ? videoFps : 0
          },
          slideshow: {
            enabled: booleanOr(slideshow.enabled, false),
            intervalSec: nearestInterval(slideshow.intervalSec),
            shuffle: booleanOr(slideshow.shuffle, true),
            transitionMs: Number.isFinite(Number(slideshow.transitionMs)) ? Math.round(clamp(Number(slideshow.transitionMs), TRANSITION_RANGE.min, TRANSITION_RANGE.max)) : 900
          }
        },
        effect: normalizeEffect(effect, "frosted", false),
        components,
        ui: {
          tab: UI_TABS.includes(source.ui?.tab) ? source.ui.tab : "theme"
        }
      };
    }
    function newId() {
      try {
        if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
      } catch {
      }
      return `w_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
    }
    function mediaKindOf(file) {
      const type = typeof file?.type === "string" ? file.type : "";
      const name = typeof file?.name === "string" ? file.name : "";
      if (type.startsWith("video/") || !type.startsWith("image/") && looksLikeVideoFile(file)) return "video";
      if (type.startsWith("image/") || IMAGE_EXTENSION.test(name)) return "image";
      return null;
    }
    function cleanName(path, fallback = "wallpaper") {
      const raw = String(path ?? "").split(/[?#]/)[0];
      const tail = raw.split(/[\\/]/).filter(Boolean).pop() || raw;
      let decoded = tail;
      try {
        decoded = decodeURIComponent(tail);
      } catch {
      }
      return (decoded || fallback).slice(0, 120);
    }
    function probeImage(src) {
      return new Promise((resolve, reject) => {
        if (typeof Image === "undefined") {
          resolve({ width: 0, height: 0, image: null });
          return;
        }
        const image = new Image();
        image.decoding = "async";
        let settled = false;
        const timer = setTimeout(() => {
          finish(new Error("Image load timed out"));
        }, 12e3);
        const finish = (error) => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          image.onload = null;
          image.onerror = null;
          if (error) reject(error);
          else resolve({ width: image.naturalWidth || 0, height: image.naturalHeight || 0, image });
        };
        image.onload = () => {
          finish();
        };
        image.onerror = () => {
          finish(new Error("Image could not be decoded"));
        };
        image.src = src;
      });
    }
    function optimizedMeta(record) {
      const optimized = record.optimized;
      if (!optimized || typeof optimized !== "object" || optimized.blob == null) return null;
      return {
        width: Number(optimized.width) || 0,
        height: Number(optimized.height) || 0,
        maxResolution: Number(optimized.maxResolution) || 0,
        maxFps: Number(optimized.maxFps) || 0,
        mimeType: typeof optimized.mimeType === "string" ? optimized.mimeType : ""
      };
    }
    function metaFromRecord(record, src, thumbSrc, optimizedSrc = null) {
      const media = record.media === "video" ? "video" : "image";
      return {
        id: record.id,
        name: record.name,
        path: record.path ?? record.name,
        kind: record.kind === "url" ? "url" : record.kind === "folder" ? "folder" : "file",
        media,
        size: Number(record.size) || 0,
        width: Number(record.width) || 0,
        height: Number(record.height) || 0,
        duration: Number(record.duration) || 0,
        addedAt: Number(record.addedAt) || 0,
        src,
        thumbSrc: thumbSrc ?? (media === "image" ? src : null),
        optimizedSrc: media === "video" && optimizedSrc !== null ? optimizedSrc : null,
        optimized: media === "video" ? optimizedMeta(record) : null
      };
    }
    function loadImageElement(src) {
      return new Promise((resolve) => {
        if (typeof Image === "undefined") {
          resolve(null);
          return;
        }
        const image = new Image();
        let settled = false;
        const timer = setTimeout(() => {
          finish(null);
        }, 12e3);
        const finish = (value) => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          image.onload = null;
          image.onerror = null;
          resolve(value);
        };
        image.onload = () => {
          finish(image);
        };
        image.onerror = () => {
          finish(null);
        };
        image.decoding = "async";
        image.src = src;
      });
    }
    async function createThumbnail(src, width, height, decoded = null) {
      if (typeof document === "undefined" || typeof createImageBitmap === "undefined") return null;
      const longest = Math.max(Number(width) || 0, Number(height) || 0);
      if (longest > 0 && longest <= THUMB_MAX_SIDE) return null;
      try {
        const image = decoded ?? await loadImageElement(src);
        if (image === null) return null;
        const naturalWidth = image.naturalWidth || width || THUMB_MAX_SIDE;
        const naturalHeight = image.naturalHeight || height || THUMB_MAX_SIDE;
        const scale = Math.min(1, THUMB_MAX_SIDE / Math.max(naturalWidth, naturalHeight));
        const targetWidth = Math.max(1, Math.round(naturalWidth * scale));
        const targetHeight = Math.max(1, Math.round(naturalHeight * scale));
        const canvas = document.createElement("canvas");
        canvas.width = targetWidth;
        canvas.height = targetHeight;
        const context = canvas.getContext("2d");
        if (context === null) return null;
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, targetWidth, targetHeight);
        context.drawImage(image, 0, 0, targetWidth, targetHeight);
        const blob = await new Promise((resolve) => {
          try {
            canvas.toBlob((value) => {
              resolve(value);
            }, "image/jpeg", THUMB_QUALITY);
          } catch {
            resolve(null);
          }
        });
        return blob instanceof Blob && blob.size > 0 ? blob : null;
      } catch (error) {
        console.warn("[dsh-wallpaper] could not build a thumbnail; using the original image", error);
        return null;
      }
    }
    async function probeVideoUrl(raw) {
      const info = await inspectVideo(raw, { thumbnail: false });
      let thumb = null;
      try {
        const preview = await inspectVideo(raw, {
          thumbnail: true,
          crossOrigin: true,
          timeoutMs: 5e3
        });
        thumb = preview.thumb;
      } catch {
        thumb = null;
      }
      return { ...info, thumb };
    }
    var WallpaperStore = class {
      constructor(storage = null) {
        if (storage === null && typeof window !== "undefined") {
          try {
            this.storage = window.localStorage;
          } catch {
            this.storage = null;
          }
        } else {
          this.storage = storage;
        }
        this.listeners = /* @__PURE__ */ new Set();
        this.objectUrls = /* @__PURE__ */ new Map();
        this.revokeTimers = /* @__PURE__ */ new Set();
        this.pendingRevokes = /* @__PURE__ */ new Set();
        this.preloads = /* @__PURE__ */ new Map();
        this.disposed = false;
        this.overlayVisible = false;
        this.cancelRequested = false;
        this.selectionEpoch = 0;
        this.activeTranscode = null;
        this.optimizeScheduled = false;
        this.optimizeForced = false;
        this.optimizeSuppressed = /* @__PURE__ */ new Set();
        this.snapshot = {
          settings: this.readSettings(),
          images: [],
          imagesReady: false,
          scheme: "light",
          layers: freshLayers(),
          activeImage: null,
          activeVideoSrc: null,
          wallpaperActive: false,
          importing: null,
          transcode: null,
          notice: null,
          advancing: false
        };
        void this.loadImages();
      }
      getSnapshot = () => this.snapshot;
      subscribe = (listener) => {
        this.listeners.add(listener);
        return () => {
          this.listeners.delete(listener);
        };
      };
      setScheme = (scheme) => {
        const next = scheme === "dark" ? "dark" : "light";
        if (this.snapshot.scheme === next) return;
        this.publish({ scheme: next });
      };
      dismissNotice = () => {
        if (this.snapshot.notice !== null) this.publish({ notice: null });
      };
      /** Switch the settings page's horizontal navigation tab. */
      setTab = (tab) => {
        if (!UI_TABS.includes(tab)) return;
        if (this.snapshot.settings.ui.tab === tab) return;
        this.updateSettings((settings) => ({ ...settings, ui: { ...settings.ui, tab } }));
      };
      dispose() {
        this.disposed = true;
        this.listeners.clear();
        if (this.activeTranscode !== null) {
          const state = this.activeTranscode;
          this.activeTranscode = null;
          try {
            state.controller.abort();
          } catch {
          }
        }
        for (const timer of this.revokeTimers) clearTimeout(timer);
        this.revokeTimers.clear();
        for (const entry of this.objectUrls.values()) {
          this.revokeEntry(entry);
        }
        this.objectUrls.clear();
        for (const url of this.pendingRevokes) URL.revokeObjectURL(url);
        this.pendingRevokes.clear();
        this.preloads.clear();
        this.cancelRequested = true;
      }
      revokeEntry(entry) {
        const urls = /* @__PURE__ */ new Set([entry.src, entry.thumbSrc, entry.optimizedSrc]);
        for (const url of urls) {
          if (typeof url === "string" && url.startsWith("blob:")) {
            try {
              URL.revokeObjectURL(url);
            } catch {
            }
          }
        }
      }
      /** Revoke one object URL after a transition without disturbing newer URLs. */
      revokeObjectUrlLater(url, delayMs = 1500) {
        if (typeof url !== "string" || !url.startsWith("blob:")) return;
        this.pendingRevokes.add(url);
        const timer = setTimeout(() => {
          this.revokeTimers.delete(timer);
          this.pendingRevokes.delete(url);
          try {
            URL.revokeObjectURL(url);
          } catch {
          }
        }, delayMs);
        this.revokeTimers.add(timer);
      }
      readSettings() {
        try {
          const raw = this.storage?.getItem(STORAGE_KEY);
          if (raw == null) return defaultSettings();
          return normalizeSettings(JSON.parse(raw));
        } catch (error) {
          console.warn("[dsh-wallpaper] could not read saved settings; using defaults", error);
          return defaultSettings();
        }
      }
      persistSettings(settings) {
        try {
          this.storage?.setItem(STORAGE_KEY, JSON.stringify(settings));
          return true;
        } catch (error) {
          console.error("[dsh-wallpaper] could not save settings", error);
          return false;
        }
      }
      publish(patch) {
        if (this.disposed) return;
        const next = { ...this.snapshot, ...patch };
        const previous = this.snapshot.settings.wallpaper;
        const current = next.settings.wallpaper;
        if (current.activeId !== previous.activeId || current.enabled !== previous.enabled || current.slideshow.enabled !== previous.slideshow.enabled) {
          this.selectionEpoch += 1;
        }
        const activeImage = next.images.find((image) => image.id === next.settings.wallpaper.activeId) ?? null;
        next.activeImage = activeImage;
        next.wallpaperActive = next.settings.wallpaper.enabled && activeImage !== null;
        next.activeVideoSrc = resolveVideoSrc(activeImage, next.settings.wallpaper.video);
        this.snapshot = next;
        for (const listener of [...this.listeners]) {
          try {
            listener();
          } catch (error) {
            console.error("[dsh-wallpaper] subscriber failed", error);
          }
        }
        this.queueOptimize();
      }
      nextLayers(settings, images) {
        const active = settings.wallpaper.enabled ? images.find((image) => image.id === settings.wallpaper.activeId) ?? null : null;
        const target = active?.media === "video" ? active.thumbSrc ?? null : active?.src ?? null;
        const current = this.snapshot.layers ?? EMPTY_LAYERS;
        if (target === null) {
          this.overlayVisible = false;
          return freshLayers();
        }
        if (this.overlayVisible) {
          if (current.b?.url === target) return current;
          this.overlayVisible = false;
          return {
            a: { url: target, opacity: 1 },
            b: { url: current.b?.url ?? current.a?.url ?? target, opacity: 0 }
          };
        }
        if (current.a?.url === target) return current;
        if (!current.a?.url) {
          return { a: { url: target, opacity: 1 }, b: { url: current.b?.url ?? null, opacity: 0 } };
        }
        this.overlayVisible = true;
        return { a: current.a, b: { url: target, opacity: 1 } };
      }
      /** Warm the browser cache so a slideshow switch never starts on an undecoded image. */
      preloadImage(src) {
        if (typeof Image === "undefined" || typeof src !== "string" || src === "") return Promise.resolve();
        const cached = this.preloads.get(src);
        if (cached !== void 0) return cached;
        const task = new Promise((resolve) => {
          const image = new Image();
          let settled = false;
          const finish = () => {
            if (settled) return;
            settled = true;
            clearTimeout(timer);
            image.onload = null;
            image.onerror = null;
            resolve();
          };
          const timer = setTimeout(finish, 1e4);
          image.onload = finish;
          image.onerror = finish;
          image.decoding = "async";
          image.src = src;
        });
        this.preloads.set(src, task);
        return task;
      }
      cancelImport = () => {
        this.cancelRequested = true;
      };
      /**
       * Queue the video-optimization check for after the current state publish.
       * The preview and video layer see the new settings first; encoding only
       * starts when the active wallpaper is a local video and the requested
       * quality is lower than "original".
       */
      queueOptimize(force = false) {
        if (this.disposed) return;
        if (force) this.optimizeForced = true;
        if (this.optimizeScheduled) return;
        this.optimizeScheduled = true;
        const run = () => {
          this.optimizeScheduled = false;
          if (this.disposed) return;
          const forced = this.optimizeForced;
          this.optimizeForced = false;
          this.maybeOptimize(forced);
        };
        if (typeof queueMicrotask === "function") queueMicrotask(run);
        else Promise.resolve().then(run);
      }
      maybeOptimize(force = false) {
        const state = this.snapshot;
        const image = state.activeImage;
        const video = state.settings.wallpaper.video;
        const wanted = image !== null && videoOptimizationApplies(image, video);
        const active = this.activeTranscode;
        if (!wanted || hasMatchingOptimizedCopy(image, video)) {
          if (active !== null) this.cancelActiveTranscode(false);
          return;
        }
        const quality = videoQualityKey(video);
        if (active !== null) {
          if (active.imageId === image.id && active.key === quality) return;
          this.cancelActiveTranscode(false);
        }
        const suppressionKey = `${image.id}|${quality}`;
        if (!force && this.optimizeSuppressed.has(suppressionKey)) return;
        this.startOptimize(image, video);
      }
      startOptimize(image, video) {
        const quality = videoQualityKey(video);
        const suppressionKey = `${image.id}|${quality}`;
        this.optimizeSuppressed.delete(suppressionKey);
        let controller;
        try {
          controller = new AbortController();
        } catch {
          controller = { signal: void 0, abort() {
          } };
        }
        const state = {
          imageId: image.id,
          key: quality,
          controller,
          lastPublish: 0
        };
        this.activeTranscode = state;
        this.publish({ transcode: { imageId: image.id, key: quality, progress: 0 } });
        void this.runOptimize(image, video, state);
      }
      async runOptimize(image, video, state) {
        const total = Number(image.duration) || 0;
        try {
          const result = await transcodeVideo({
            src: image.src,
            width: image.width,
            height: image.height,
            duration: total,
            maxResolution: Number(video.maxResolution) || 0,
            maxFps: Number(video.maxFps) || 0,
            signal: state.controller.signal,
            onProgress: (mediaTime, duration) => {
              if (this.disposed || this.activeTranscode !== state) return;
              const length = Number(duration) || total;
              const progress = length > 0 ? Math.min(1, Math.max(0, mediaTime / length)) : 0;
              const now = Date.now();
              if (progress >= 1 || now - state.lastPublish >= 150) {
                state.lastPublish = now;
                this.publish({
                  transcode: { imageId: state.imageId, key: state.key, progress }
                });
              }
            }
          });
          if (this.disposed || this.activeTranscode !== state) return;
          if (!this.snapshot.images.some((item) => item.id === image.id)) return;
          const record = await getRecord(image.id);
          if (this.disposed || this.activeTranscode !== state) return;
          if (!record || record.media !== "video" || record.kind === "url" || record.blob == null) {
            throw new Error("The video record changed during conversion");
          }
          const optimized = {
            blob: result.blob,
            width: result.width,
            height: result.height,
            duration: result.duration,
            maxResolution: Number(video.maxResolution) || 0,
            maxFps: result.maxFps,
            mimeType: result.mimeType,
            size: result.blob.size,
            addedAt: Date.now()
          };
          const nextRecord = { ...record, optimized };
          await putRecord(nextRecord);
          if (this.disposed || this.activeTranscode !== state) return;
          if (!this.snapshot.images.some((item) => item.id === image.id)) {
            try {
              await deleteRecord(image.id);
            } catch {
            }
            return;
          }
          const optimizedSrc = URL.createObjectURL(result.blob);
          const entry = this.objectUrls.get(image.id);
          const oldOptimized = entry?.optimizedSrc ?? null;
          if (entry === void 0) {
            this.objectUrls.set(image.id, { src: image.src, thumbSrc: image.thumbSrc, optimizedSrc });
          } else {
            entry.optimizedSrc = optimizedSrc;
          }
          const images = this.snapshot.images.map((item) => item.id === image.id ? metaFromRecord(nextRecord, item.src, item.thumbSrc, optimizedSrc) : item);
          this.activeTranscode = null;
          this.publish({ transcode: null, images });
          if (oldOptimized !== null && oldOptimized !== optimizedSrc) {
            this.revokeObjectUrlLater(
              oldOptimized,
              Math.max(1500, this.snapshot.settings.wallpaper.slideshow.transitionMs + 500)
            );
          }
        } catch (error) {
          if (this.disposed || this.activeTranscode !== state) return;
          this.activeTranscode = null;
          this.optimizeSuppressed.add(`${state.imageId}|${state.key}`);
          console.warn("[dsh-wallpaper] could not build an optimized video", error);
          this.publish({
            transcode: null,
            notice: { code: "optimizeFailed", tone: "error" }
          });
        }
      }
      cancelActiveTranscode(user = false) {
        const state = this.activeTranscode;
        if (state === null) return;
        this.activeTranscode = null;
        try {
          state.controller.abort();
        } catch {
        }
        if (user) this.optimizeSuppressed.add(`${state.imageId}|${state.key}`);
        if (!this.disposed) {
          this.publish({
            transcode: null,
            ...user ? { notice: { code: "optimizeCancelled", tone: "info" } } : {}
          });
        }
      }
      cancelTranscode = () => {
        this.cancelActiveTranscode(true);
      };
      optimizeActiveVideo = () => {
        if (this.disposed) return;
        this.queueOptimize(true);
      };
      commitSettings(nextSettings, extra = {}) {
        const settings = normalizeSettings(nextSettings);
        let notice = extra.notice;
        const { notice: _ignored, ...rest } = extra;
        if (!this.persistSettings(settings)) notice = { code: "saveFailed", tone: "error" };
        const layers = this.nextLayers(settings, this.snapshot.images);
        const patch = { ...rest, settings, layers };
        if (notice !== void 0) patch.notice = notice;
        this.publish(patch);
      }
      updateSettings(mutator) {
        const current = normalizeSettings(this.snapshot.settings);
        this.commitSettings(mutator(current));
      }
      reconcileForImages(settings, images) {
        let next = settings;
        let changed = false;
        const activeId = next.wallpaper.activeId;
        const ids = new Set(images.map((image) => image.id));
        if (images.length === 0) {
          if (activeId !== null) {
            next = { ...next, wallpaper: { ...next.wallpaper, activeId: null } };
            changed = true;
          }
        } else if (activeId === null || !ids.has(activeId)) {
          next = { ...next, wallpaper: { ...next.wallpaper, activeId: images[0].id } };
          changed = true;
        }
        if (images.length < 2 && next.wallpaper.slideshow.enabled) {
          next = { ...next, wallpaper: { ...next.wallpaper, slideshow: { ...next.wallpaper.slideshow, enabled: false } } };
          changed = true;
        }
        return { settings: next, changed };
      }
      setImages(images, extra = {}, providedSettings = null) {
        const base = providedSettings ?? this.snapshot.settings;
        const reconciled = this.reconcileForImages(normalizeSettings(base), images);
        let settings = reconciled.settings;
        let notice = extra.notice;
        const { notice: _ignored, ...rest } = extra;
        if (reconciled.changed || providedSettings !== null) {
          if (!this.persistSettings(settings)) notice = { code: "saveFailed", tone: "error" };
        }
        const layers = this.nextLayers(settings, images);
        const patch = { ...rest, settings, images, layers };
        if (notice !== void 0) patch.notice = notice;
        this.publish(patch);
      }
      async loadImages() {
        try {
          const records = await listRecords();
          if (this.disposed) return;
          const usable = records.filter((record) => record && typeof record.id === "string" && (record.kind === "url" ? typeof record.url === "string" : record.blob != null)).sort((left, right) => (Number(left.addedAt) || 0) - (Number(right.addedAt) || 0));
          const images = [];
          for (const record of usable) {
            try {
              const media = record.media === "video" ? "video" : "image";
              let thumbSrc = null;
              if (record.thumb != null) {
                try {
                  thumbSrc = URL.createObjectURL(record.thumb);
                } catch {
                  thumbSrc = null;
                }
              }
              if (record.kind === "url") {
                if (thumbSrc !== null) {
                  this.objectUrls.set(record.id, { src: null, thumbSrc, optimizedSrc: null });
                }
                images.push(metaFromRecord(record, record.url, thumbSrc, null));
                continue;
              }
              const src = URL.createObjectURL(record.blob);
              let optimizedSrc = null;
              if (media === "video" && record.optimized?.blob != null) {
                try {
                  optimizedSrc = URL.createObjectURL(record.optimized.blob);
                } catch {
                  optimizedSrc = null;
                }
              }
              const displayThumb = thumbSrc ?? (media === "image" ? src : null);
              this.objectUrls.set(record.id, { src, thumbSrc: displayThumb, optimizedSrc });
              images.push(metaFromRecord(record, src, displayThumb, optimizedSrc));
            } catch (error) {
              console.warn("[dsh-wallpaper] skipped an unreadable wallpaper record", error);
            }
          }
          this.setImages(images, { imagesReady: true });
        } catch (error) {
          console.error("[dsh-wallpaper] could not load the wallpaper library", error);
          this.publish({ imagesReady: true, notice: { code: "loadFailed", tone: "error" } });
        }
      }
      revokeLater(id, delayMs = 1500) {
        const entry = this.objectUrls.get(id);
        if (entry === void 0) return;
        const timer = setTimeout(() => {
          this.revokeTimers.delete(timer);
          if (this.objectUrls.get(id) === entry) {
            this.revokeEntry(entry);
            this.objectUrls.delete(id);
          }
        }, delayMs);
        this.revokeTimers.add(timer);
      }
      updateImportProgress(done, total, mode) {
        this.publish({ importing: { done, total, mode } });
      }
      async addFiles(fileList, kind = "file") {
        if (this.disposed || this.snapshot.importing !== null) return;
        const all = Array.from(fileList ?? []);
        const mediaFiles = [];
        for (const file of all) {
          const media = mediaKindOf(file);
          if (media !== null) mediaFiles.push({ file, media });
        }
        if (mediaFiles.length === 0) {
          this.publish({ notice: { code: "noImagesFound", tone: "info" } });
          return;
        }
        const remaining = Math.max(0, MAX_IMAGES - this.snapshot.images.length);
        if (remaining <= 0) {
          this.publish({ notice: { code: "limitReached", tone: "info", params: { max: MAX_IMAGES } } });
          return;
        }
        const candidates = mediaFiles.slice(0, remaining);
        const overflow = mediaFiles.length - candidates.length;
        let skipped = overflow;
        let failed = 0;
        let added = 0;
        const existingKeys = new Set(
          this.snapshot.images.filter((image) => image.kind !== "url").map((image) => `${image.media ?? "image"}|${image.name}|${image.size}`)
        );
        const addedImages = [];
        const total = candidates.length;
        this.cancelRequested = false;
        this.publish({ importing: { done: 0, total, mode: "files" }, notice: null });
        for (let index = 0; index < candidates.length; index += 1) {
          if (this.disposed) return;
          if (this.cancelRequested) break;
          const { file, media } = candidates[index];
          const key = `${media}|${file.name}|${file.size}`;
          if (existingKeys.has(key)) {
            skipped += 1;
            this.updateImportProgress(index + 1, total, "files");
            continue;
          }
          if (file.size > (media === "video" ? MAX_VIDEO_BYTES : MAX_FILE_BYTES)) {
            skipped += 1;
            this.updateImportProgress(index + 1, total, "files");
            continue;
          }
          let src = null;
          try {
            src = URL.createObjectURL(file);
            let info;
            let thumb = null;
            if (media === "video") {
              info = await inspectVideo(src, { thumbnail: true, resolveDuration: true });
              thumb = info.thumb;
            } else {
              info = await probeImage(src);
              thumb = await createThumbnail(src, info.width, info.height, info.image);
            }
            if (this.disposed) {
              URL.revokeObjectURL(src);
              return;
            }
            if (this.cancelRequested) {
              URL.revokeObjectURL(src);
              break;
            }
            const path = kind === "folder" ? file.webkitRelativePath || file.name : file.name;
            const record = {
              id: newId(),
              name: cleanName(path, media),
              path,
              kind: kind === "folder" ? "folder" : "file",
              media,
              size: file.size,
              type: file.type || "",
              width: info.width,
              height: info.height,
              duration: media === "video" ? Number(info.duration) || 0 : 0,
              addedAt: Date.now(),
              ...thumb === null ? {} : { thumb },
              blob: file
            };
            await putRecord(record);
            if (this.disposed) {
              URL.revokeObjectURL(src);
              return;
            }
            const storedThumbSrc = thumb === null ? null : URL.createObjectURL(thumb);
            const thumbSrc = storedThumbSrc ?? (media === "image" ? src : null);
            this.objectUrls.set(record.id, { src, thumbSrc, optimizedSrc: null });
            addedImages.push(metaFromRecord(record, src, thumbSrc));
            existingKeys.add(key);
            added += 1;
          } catch (error) {
            if (src !== null) URL.revokeObjectURL(src);
            console.warn("[dsh-wallpaper] could not add a wallpaper file", error);
            failed += 1;
          }
          this.updateImportProgress(index + 1, total, "files");
        }
        if (this.disposed) return;
        const images = [...this.snapshot.images, ...addedImages];
        let notice;
        if (this.cancelRequested) {
          notice = { code: "importCancelled", tone: "info", params: { added, skipped, failed } };
        } else if (added > 0) {
          notice = skipped + failed === 0 ? { code: "imported", tone: "info", params: { added } } : { code: "importedPartial", tone: "info", params: { added, skipped, failed } };
        } else if (overflow > 0) {
          notice = { code: "limitReached", tone: "info", params: { max: MAX_IMAGES } };
        } else {
          notice = { code: "nothingImported", tone: "error", params: { skipped, failed } };
        }
        this.cancelRequested = false;
        this.setImages(images, { importing: null, notice });
      }
      async addImageUrl(input) {
        if (this.disposed || this.snapshot.importing !== null) return false;
        const raw = String(input ?? "").trim();
        if (raw === "" || raw.length > MAX_URL_LENGTH) {
          this.publish({ notice: { code: "urlInvalid", tone: "error" } });
          return false;
        }
        let parsed;
        try {
          parsed = new URL(raw);
        } catch {
          this.publish({ notice: { code: "urlInvalid", tone: "error" } });
          return false;
        }
        if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
          this.publish({ notice: { code: "urlInvalid", tone: "error" } });
          return false;
        }
        if (this.snapshot.images.some((image2) => image2.kind === "url" && image2.path === raw)) {
          this.publish({ notice: { code: "urlExists", tone: "info" } });
          return false;
        }
        if (this.snapshot.images.length >= MAX_IMAGES) {
          this.publish({ notice: { code: "limitReached", tone: "info", params: { max: MAX_IMAGES } } });
          return false;
        }
        this.publish({ importing: { done: 0, total: 1, mode: "url" }, notice: null });
        let media = "image";
        let info = null;
        let thumb = null;
        const preferVideo = looksLikeVideoName(parsed.pathname);
        try {
          if (preferVideo) {
            try {
              info = await probeVideoUrl(raw);
              media = "video";
              thumb = info.thumb;
            } catch {
              info = await probeImage(raw);
              media = "image";
            }
          } else {
            try {
              info = await probeImage(raw);
              media = "image";
            } catch {
              info = await probeVideoUrl(raw);
              media = "video";
              thumb = info.thumb;
            }
          }
        } catch (error) {
          console.warn("[dsh-wallpaper] could not load a wallpaper URL", error);
          if (!this.disposed) this.publish({ importing: null, notice: { code: "urlFailed", tone: "error" } });
          return false;
        }
        if (this.disposed) return false;
        const urlTail = parsed.pathname.split("/").filter(Boolean).pop();
        const name = urlTail ? cleanName(urlTail, media) : parsed.hostname;
        const record = {
          id: newId(),
          name,
          path: raw,
          kind: "url",
          media,
          size: 0,
          type: "",
          width: info.width,
          height: info.height,
          duration: media === "video" ? Number(info.duration) || 0 : 0,
          addedAt: Date.now(),
          ...thumb === null ? {} : { thumb },
          url: raw
        };
        try {
          await putRecord(record);
        } catch (error) {
          console.error("[dsh-wallpaper] could not save a wallpaper URL", error);
          if (!this.disposed) this.publish({ importing: null, notice: { code: "storageUnavailable", tone: "error" } });
          return false;
        }
        if (this.disposed) return false;
        let thumbSrc = null;
        if (thumb !== null) {
          try {
            thumbSrc = URL.createObjectURL(thumb);
            this.objectUrls.set(record.id, { src: null, thumbSrc, optimizedSrc: null });
          } catch {
            thumbSrc = null;
          }
        }
        const image = metaFromRecord(record, raw, thumbSrc, null);
        this.setImages([...this.snapshot.images, image], {
          importing: null,
          notice: { code: "urlAdded", tone: "info", params: { name } }
        });
        return true;
      }
      async removeImage(id) {
        if (this.disposed) return;
        const images = this.snapshot.images;
        const index = images.findIndex((image) => image.id === id);
        if (index < 0) return;
        const next = images.filter((image) => image.id !== id);
        let settings = this.snapshot.settings;
        if (settings.wallpaper.activeId === id) {
          const replacement = next[Math.min(index, next.length - 1)] ?? null;
          settings = {
            ...settings,
            wallpaper: { ...settings.wallpaper, activeId: replacement?.id ?? null }
          };
        }
        const hadObjectUrl = this.objectUrls.has(id);
        this.setImages(
          next,
          { notice: { code: "removed", tone: "info", params: { name: images[index].name } } },
          settings !== this.snapshot.settings ? settings : null
        );
        if (hadObjectUrl) this.revokeLater(id, Math.max(1500, this.snapshot.settings.wallpaper.slideshow.transitionMs + 500));
        try {
          await deleteRecord(id);
        } catch (error) {
          console.error("[dsh-wallpaper] could not remove an image record", error);
          if (!this.disposed) this.publish({ notice: { code: "removeFailed", tone: "error" } });
        }
      }
      async clearImages() {
        if (this.disposed) return;
        const images = [...this.snapshot.images];
        if (images.length === 0) return;
        const results = await Promise.allSettled(images.map((image) => deleteRecord(image.id)));
        if (this.disposed) return;
        const failures = results.filter((result) => result.status === "rejected").length;
        for (const image of images) {
          const entry = this.objectUrls.get(image.id);
          if (entry !== void 0) {
            this.revokeEntry(entry);
            this.objectUrls.delete(image.id);
          }
        }
        this.setImages([], {
          importing: null,
          notice: failures === 0 ? { code: "imagesCleared", tone: "info", params: { count: images.length } } : { code: "imagesClearPartial", tone: "error", params: { removed: images.length - failures, failed: failures } }
        });
      }
      setActiveImage(id) {
        if (id !== null && !this.snapshot.images.some((image) => image.id === id)) return;
        if (this.snapshot.settings.wallpaper.activeId === id) return;
        this.updateSettings((settings) => ({
          ...settings,
          wallpaper: { ...settings.wallpaper, activeId: id }
        }));
      }
      /**
       * Move to the next wallpaper. The target image is decoded first so the
       * crossfade never starts on an empty or loading image. `advancing` disables
       * overlapping requests, and the post-await checks let a manual selection,
       * deletion, or slideshow switch-off cancel a pending advance safely.
       */
      nextImage = async () => {
        if (this.disposed || this.snapshot.advancing) return;
        const images = this.snapshot.images;
        if (images.length < 2) return;
        const start = this.snapshot.settings;
        const epoch = this.selectionEpoch;
        const current = images.findIndex((image) => image.id === start.wallpaper.activeId);
        const shuffle = start.wallpaper.slideshow.shuffle;
        let next = 0;
        if (shuffle) {
          next = Math.floor(Math.random() * (images.length - 1));
          if (current >= 0 && next >= current) next += 1;
        } else {
          next = current < 0 ? 0 : (current + 1) % images.length;
        }
        const target = images[next];
        if (target === void 0) return;
        this.publish({ advancing: true });
        try {
          const source = target.media === "video" ? resolveVideoSrc(target, start.wallpaper.video) : target.src;
          if (target.media === "video") await preloadVideo(source);
          else await this.preloadImage(source);
          if (this.disposed) return;
          const now = this.snapshot;
          const stillExists = now.images.some((image) => image.id === target.id);
          if (stillExists && this.selectionEpoch === epoch) this.setActiveImage(target.id);
        } catch (error) {
          console.warn("[dsh-wallpaper] could not prepare the next wallpaper", error);
        } finally {
          if (!this.disposed) this.publish({ advancing: false });
        }
      };
      setWallpaperEnabled(enabled) {
        this.updateSettings((settings) => ({
          ...settings,
          wallpaper: { ...settings.wallpaper, enabled: Boolean(enabled) }
        }));
      }
      setFit(fit) {
        if (!FIT_VALUES.includes(fit)) return;
        this.updateSettings((settings) => ({
          ...settings,
          wallpaper: { ...settings.wallpaper, fit }
        }));
      }
      setBrightness(value) {
        const brightness = Number(value);
        if (!Number.isFinite(brightness)) return;
        this.updateSettings((settings) => ({
          ...settings,
          wallpaper: {
            ...settings.wallpaper,
            brightness: clamp(brightness, BRIGHTNESS_RANGE.min, BRIGHTNESS_RANGE.max)
          }
        }));
      }
      setSlideshow(patch) {
        this.updateSettings((settings) => {
          let slideshow = { ...settings.wallpaper.slideshow, ...patch };
          if (patch?.enabled === true && this.snapshot.images.length < 2) slideshow = { ...slideshow, enabled: false };
          return { ...settings, wallpaper: { ...settings.wallpaper, slideshow } };
        });
      }
      setVideoPlaybackRate(value) {
        const playbackRate = cleanPlaybackRate(value);
        if (this.snapshot.settings.wallpaper.video.playbackRate === playbackRate) return;
        this.updateSettings((settings) => ({
          ...settings,
          wallpaper: {
            ...settings.wallpaper,
            video: { ...settings.wallpaper.video, playbackRate }
          }
        }));
      }
      setVideoQuality(patch) {
        if (!patch || typeof patch !== "object") return;
        this.updateSettings((settings) => {
          const current = settings.wallpaper.video;
          const next = { ...current };
          if ("maxResolution" in patch) {
            const value = Number(patch.maxResolution);
            if (value === 0 || VIDEO_RESOLUTIONS.includes(value)) next.maxResolution = value;
          }
          if ("maxFps" in patch) {
            const value = Number(patch.maxFps);
            if (value === 0 || VIDEO_FPS_LIMITS.includes(value)) next.maxFps = value;
          }
          if (next.maxResolution === current.maxResolution && next.maxFps === current.maxFps) return settings;
          return {
            ...settings,
            wallpaper: { ...settings.wallpaper, video: next }
          };
        });
      }
      setPreset(id) {
        if (id !== CUSTOM_PRESET_ID && !PRESET_IDS.includes(id)) return;
        this.updateSettings((settings) => ({
          ...settings,
          theme: { ...settings.theme, presetId: id }
        }));
      }
      palettesOf(theme) {
        if (theme.presetId === CUSTOM_PRESET_ID) return clonePalettes(theme.custom);
        return {
          light: resolvePalette(theme.presetId, theme.custom, "light"),
          dark: resolvePalette(theme.presetId, theme.custom, "dark")
        };
      }
      copyCurrentToCustom() {
        this.updateSettings((settings) => {
          if (settings.theme.presetId === CUSTOM_PRESET_ID) return settings;
          return {
            ...settings,
            theme: { presetId: CUSTOM_PRESET_ID, custom: this.palettesOf(settings.theme) }
          };
        });
      }
      setCustomColor(scheme, field, hex) {
        if (!PALETTE_FIELDS.includes(field) || !isHexColor(hex)) return;
        const mode = scheme === "dark" ? "dark" : "light";
        this.updateSettings((settings) => {
          const custom = this.palettesOf(settings.theme);
          const nextPalette = { ...custom[mode], [field]: normalizeHex(hex, custom[mode][field]) };
          return {
            ...settings,
            theme: {
              presetId: CUSTOM_PRESET_ID,
              custom: clonePalettes({ ...custom, [mode]: nextPalette })
            }
          };
        });
      }
      resetCustomPalette() {
        this.updateSettings((settings) => ({
          ...settings,
          theme: { ...settings.theme, custom: defaultCustomPalettes() }
        }));
      }
      setEffectMode(mode) {
        if (!EFFECT_MODES.includes(mode)) return;
        this.updateSettings((settings) => ({ ...settings, effect: defaultEffectFor(mode) }));
      }
      setEffectParam(key, value) {
        if (!PARAM_KEYS.includes(key) || !Number.isFinite(Number(value))) return;
        const range = EFFECT_RANGES[key];
        this.updateSettings((settings) => ({
          ...settings,
          effect: normalizeEffect(
            { ...settings.effect, [key]: clamp(Number(value), range.min, range.max) },
            "frosted",
            false
          )
        }));
      }
      resetEffectParams() {
        this.updateSettings((settings) => ({
          ...settings,
          effect: defaultEffectFor(EFFECT_MODES.includes(settings.effect.mode) ? settings.effect.mode : "frosted")
        }));
      }
      setComponentEnabled(id, enabled) {
        if (!COMPONENT_IDS.includes(id)) return;
        this.updateSettings((settings) => {
          const components = { ...settings.components };
          if (enabled) {
            if (components[id] === void 0) components[id] = resolveEffect(settings, id);
          } else {
            delete components[id];
          }
          return { ...settings, components };
        });
      }
      setComponentMode(id, mode) {
        if (!COMPONENT_IDS.includes(id) || !COMPONENT_EFFECT_MODES.includes(mode)) return;
        this.updateSettings((settings) => ({
          ...settings,
          components: { ...settings.components, [id]: defaultEffectFor(mode) }
        }));
      }
      setComponentParam(id, key, value) {
        if (!COMPONENT_IDS.includes(id) || !PARAM_KEYS.includes(key) || !Number.isFinite(Number(value))) return;
        const range = EFFECT_RANGES[key];
        this.updateSettings((settings) => {
          const override = settings.components[id];
          if (override === void 0) return settings;
          return {
            ...settings,
            components: {
              ...settings.components,
              [id]: normalizeEffect(
                { ...override, [key]: clamp(Number(value), range.min, range.max) },
                override.mode,
                true
              )
            }
          };
        });
      }
      resetComponentParams(id) {
        if (!COMPONENT_IDS.includes(id)) return;
        this.updateSettings((settings) => {
          const override = settings.components[id];
          if (override === void 0 || !COMPONENT_EFFECT_MODES.includes(override.mode)) return settings;
          return {
            ...settings,
            components: { ...settings.components, [id]: defaultEffectFor(override.mode) }
          };
        });
      }
      resetAppearance() {
        this.updateSettings((settings) => {
          const defaults = defaultSettings();
          return {
            ...defaults,
            wallpaper: {
              ...defaults.wallpaper,
              activeId: settings.wallpaper.activeId,
              enabled: true
            },
            // Resetting the appearance should not yank the user to another tab.
            ui: settings.ui
          };
        });
      }
    };

    // src/client/tokens.js
    var THEME_LAYER_SOURCE = "dsh-wallpaper";
    var FIT_VALUES2 = Object.freeze({
      cover: { size: "cover", repeat: "no-repeat" },
      contain: { size: "contain", repeat: "no-repeat" },
      tile: { size: "auto", repeat: "repeat" }
    });
    function urlValue(url) {
      return url ? `url(${JSON.stringify(url)})` : "none";
    }
    function pair(light, dark) {
      return { light: String(light), dark: String(dark) };
    }
    function same(value) {
      return pair(value, value);
    }
    function buildThemeOverrides(snapshot) {
      const settings = snapshot.settings;
      const light = resolvePalette(settings.theme.presetId, settings.theme.custom, "light");
      const dark = resolvePalette(settings.theme.presetId, settings.theme.custom, "dark");
      const tokens = {};
      if (settings.theme.presetId !== OFFICIAL_PRESET_ID) {
        const lightTokens = buildPaletteTokens(light);
        const darkTokens = buildPaletteTokens(dark);
        for (const [name, value] of Object.entries(lightTokens)) {
          tokens[name] = pair(value, darkTokens[name] ?? value);
        }
      }
      const active = snapshot.wallpaperActive === true;
      if (!active) return tokens;
      const wallpaper = settings.wallpaper;
      const fit = FIT_VALUES2[wallpaper.fit] ?? FIT_VALUES2.cover;
      const layers = snapshot.layers;
      tokens["--dsw-alias-bg-base"] = same("transparent");
      tokens["--dsw-specific-sidebar-fill"] = same("transparent");
      tokens["--dsw-alias-bg-document-preview"] = same("transparent");
      tokens["--dswp-backdrop"] = pair(light.bg, dark.bg);
      tokens["--dswp-layer-a"] = same(urlValue(layers?.a?.url ?? null));
      tokens["--dswp-layer-b"] = same(urlValue(layers?.b?.url ?? null));
      tokens["--dswp-layer-a-o"] = same(layers?.a?.opacity ?? 0);
      tokens["--dswp-layer-b-o"] = same(layers?.b?.opacity ?? 0);
      tokens["--dswp-transition"] = same(`${wallpaper.slideshow.transitionMs}ms`);
      tokens["--dswp-wallpaper-size"] = same(fit.size);
      tokens["--dswp-wallpaper-repeat"] = same(fit.repeat);
      tokens["--dswp-video-fit"] = same(wallpaper.fit === "contain" ? "contain" : "cover");
      tokens["--dswp-wallpaper-filter"] = same(`brightness(${wallpaper.brightness})`);
      for (const id of COMPONENT_IDS) {
        const effect = resolveEffect(settings, id);
        const lightSurface2 = resolveSurface("light", light, effect, id);
        const darkSurface2 = resolveSurface("dark", dark, effect, id);
        tokens[`--dswp-${id}-bg`] = pair(lightSurface2.background, darkSurface2.background);
        tokens[`--dswp-${id}-filter`] = pair(lightSurface2.filter, darkSurface2.filter);
        tokens[`--dswp-${id}-shadow`] = pair(lightSurface2.boxShadow, darkSurface2.boxShadow);
      }
      const overlayEffect = normalizeEffect(resolveEffect(settings, "overlays"), "frosted", true);
      const lightFill = resolveMenuFill("light", light, overlayEffect);
      const darkFill = resolveMenuFill("dark", dark, overlayEffect);
      tokens["--dsw-menu-surface-fill"] = pair(lightFill, darkFill);
      tokens["--dsw-specific-menu"] = pair(lightFill, darkFill);
      tokens["--dsw-alias-menu-group-header-fill"] = pair(lightFill, darkFill);
      const lightSurface = resolveSurface("light", light, overlayEffect, "overlays");
      const darkSurface = resolveSurface("dark", dark, overlayEffect, "overlays");
      tokens["--dsw-menu-backdrop-filter"] = pair(lightSurface.filter, darkSurface.filter);
      tokens["--dsw-mask-blur"] = pair(lightSurface.filter, darkSurface.filter);
      return tokens;
    }
    function isWallpaperActive(snapshot) {
      return snapshot?.settings?.wallpaper?.enabled === true && snapshot?.activeImage != null;
    }

    // src/client/ui/host.js
    var React2 = __toESM(require("react"), 1);

    // src/client/styles.js
    var APP_CSS = `
    .dswp-page {
      --dswp-focus: var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
      display: flex;
      flex-direction: column;
      gap: 24px;
      width: 100%;
      min-width: 0;
      padding: 8px 0;
      color: var(--dsw-alias-label-primary);
    }
    .dswp-page * { box-sizing: border-box; }
    .dswp-tabs {
      display: flex;
      gap: 2px;
      min-width: 0;
      overflow-x: auto;
      scrollbar-width: none;
      border-bottom: 0.5px solid var(--dsw-alias-border-l2);
    }
    .dswp-tabs::-webkit-scrollbar { display: none; }
    .dswp-tab {
      flex: none;
      height: 40px;
      padding: 0 14px;
      margin-bottom: -0.5px;
      border: 0;
      border-bottom: 2px solid transparent;
      background: transparent;
      color: var(--dsw-alias-label-secondary);
      font: inherit;
      font-size: 13px;
      line-height: 20px;
      font-weight: 500;
      white-space: nowrap;
      cursor: pointer;
    }
    .dswp-tab:hover { color: var(--dsw-alias-label-primary); }
    .dswp-tab[aria-selected="true"] {
      color: var(--dsw-alias-label-primary);
      border-bottom-color: var(--dsw-alias-state-business-primary);
    }
    .dswp-tab:focus-visible {
      outline: var(--dsw-focus-ring-width, 2px) solid var(--dswp-focus);
      outline-offset: -2px;
      border-radius: var(--dsw-radius-sm);
    }
    .dswp-tabPanel { display: flex; flex-direction: column; gap: 24px; min-width: 0; }
    .dswp-pageTitle {
      margin: 0;
      font-size: 18px;
      line-height: 28px;
      font-weight: 500;
    }
    .dswp-pageIntro {
      margin: 0;
      max-width: 64ch;
      font-size: 13px;
      line-height: 20px;
      color: var(--dsw-alias-label-secondary);
    }
    .dswp-section {
      display: flex;
      flex-direction: column;
      gap: 12px;
      min-width: 0;
    }
    .dswp-sectionHead { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
    .dswp-sectionHeading {
      margin: 0;
      font-size: 15px;
      line-height: 22px;
      font-weight: 500;
      color: var(--dsw-alias-label-primary);
    }
    .dswp-sectionDesc {
      margin: 0;
      font-size: 13px;
      line-height: 20px;
      color: var(--dsw-alias-label-secondary);
    }
    .dswp-subsection {
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-width: 0;
      padding-top: 8px;
      border-top: 0.5px solid var(--dsw-alias-border-l2);
    }
    .dswp-subheading {
      margin: 0;
      font-size: 14px;
      line-height: 22px;
      font-weight: 500;
    }
    .dswp-muted { color: var(--dsw-alias-label-tertiary); }
    .dswp-small { font-size: 12px; line-height: 18px; }
    .dswp-hidden { display: none; }
    .dswp-inlineHead {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      min-width: 0;
    }
    .dswp-previewCard {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding: 14px;
      border: 0.5px solid var(--dsw-alias-border-l3);
      border-radius: var(--dsw-radius-xl);
      background: var(--dsw-alias-bg-layer-1);
      min-width: 0;
    }
    .dswp-previewTitle {
      margin: 0;
      font-size: 14px;
      line-height: 22px;
      font-weight: 500;
    }
    .dswp-previewControls {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .dswp-previewMeta {
      margin: 0;
      font-size: 12px;
      line-height: 18px;
      color: var(--dsw-alias-label-tertiary);
      overflow-wrap: anywhere;
    }
    .dswp-previewStage {
      position: relative;
      width: 100%;
      height: 238px;
      overflow: hidden;
      border-radius: var(--dsw-radius-lg);
      border: 0.5px solid var(--dsw-alias-border-l2);
      background-size: cover;
      background-position: center;
    }
    .dswp-pvWallpaper {
      position: absolute;
      inset: 0;
      background-position: center;
      pointer-events: none;
    }
    .dswp-pvVideoBadge {
      position: absolute;
      top: 8px;
      right: 8px;
      z-index: 2;
      padding: 0 7px;
      border-radius: 999px;
      background: var(--dsw-alias-bg-overlay);
      color: var(--dsw-alias-label-primary);
      font-size: 10px;
      line-height: 18px;
      box-shadow: var(--dsw-elevation-soft);
      pointer-events: none;
    }
    .dswp-pvLayout {
      position: relative;
      z-index: 1;
      display: grid;
      grid-template-columns: 92px minmax(0, 1fr);
      gap: 8px;
      height: 100%;
      padding: 8px;
    }
    .dswp-pvSidebar {
      display: flex;
      flex-direction: column;
      gap: 6px;
      min-width: 0;
      padding: 10px 8px;
      overflow: hidden;
      border-radius: var(--dsw-radius-md);
      font-size: 11px;
      line-height: 16px;
    }
    .dswp-pvBrand {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      font-weight: 600;
      white-space: nowrap;
    }
    .dswp-pvBrandDot {
      flex: none;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--dswp-pv-accent-fill);
    }
    .dswp-pvNav { display: flex; flex-direction: column; gap: 3px; }
    .dswp-pvNavItem {
      padding: 4px 6px;
      overflow: hidden;
      border-radius: 6px;
      text-overflow: ellipsis;
      white-space: nowrap;
      opacity: 0.82;
    }
    .dswp-pvNavItem[data-active="true"] {
      background: var(--dswp-pv-nav-active);
      opacity: 1;
      font-weight: 500;
    }
    .dswp-pvMain {
      display: flex;
      flex-direction: column;
      gap: 6px;
      min-width: 0;
      padding: 8px;
      overflow: hidden;
      border-radius: var(--dsw-radius-md);
    }
    .dswp-pvHeader {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-width: 0;
      padding: 6px 8px;
      border-radius: var(--dsw-radius-sm);
      font-size: 11px;
      line-height: 16px;
    }
    .dswp-pvTitle {
      overflow: hidden;
      font-weight: 500;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .dswp-pvTabs { display: flex; flex: none; gap: 8px; opacity: 0.7; font-size: 10px; }
    .dswp-pvTabActive { color: var(--dswp-pv-accent-text); opacity: 1; }
    .dswp-pvConversation {
      display: flex;
      flex: 1;
      flex-direction: column;
      gap: 6px;
      min-height: 0;
      padding: 0 4px;
      overflow: hidden;
      font-size: 11px;
      line-height: 16px;
    }
    .dswp-pvAssistant { max-width: 92%; opacity: 0.84; }
    .dswp-pvBubble {
      align-self: flex-end;
      max-width: 82%;
      padding: 5px 8px;
      border-radius: 10px;
      font-size: 11px;
      line-height: 16px;
    }
    .dswp-pvComposer {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
      padding: 7px 10px;
      border-radius: 14px;
      font-size: 11px;
      line-height: 16px;
    }
    .dswp-pvComposerPlaceholder {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      opacity: 0.6;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .dswp-pvSend {
      display: flex;
      flex: none;
      align-items: center;
      justify-content: center;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background: var(--dswp-pv-accent-fill);
      color: #ffffff;
      font-size: 12px;
      line-height: 1;
    }
    .dswp-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      height: 32px;
      padding: 0 12px;
      border: 0;
      border-radius: var(--dsw-radius-md);
      background: transparent;
      color: var(--dsw-alias-label-primary);
      font: inherit;
      font-size: 13px;
      line-height: 20px;
      font-weight: 500;
      white-space: nowrap;
      cursor: pointer;
    }
    .dswp-btn:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
    .dswp-btn:active:not(:disabled) { background: var(--dsw-alias-interactive-bg-active); }
    .dswp-btn:disabled { cursor: not-allowed; opacity: 0.4; }
    .dswp-btn:focus-visible {
      outline: var(--dsw-focus-ring-width, 2px) solid var(--dswp-focus);
      outline-offset: 2px;
    }
    .dswp-btnPrimary {
      background: var(--dsw-alias-button-primary-fill);
      color: var(--dsw-alias-label-primary-foreground);
    }
    .dswp-btnPrimary:hover:not(:disabled) { background: var(--dsw-alias-button-primary-hover); }
    .dswp-btnOutline { box-shadow: inset 0 0 0 0.5px var(--dsw-alias-border-l4); }
    .dswp-btnSmall { height: 28px; padding: 0 10px; border-radius: var(--dsw-radius-sm); font-size: 12px; line-height: 18px; }
    .dswp-btnDanger { color: var(--dsw-alias-state-error-primary); }
    .dswp-btn[data-armed="true"] {
      background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, transparent);
      box-shadow: inset 0 0 0 0.5px var(--dsw-alias-state-error-primary);
    }
    .dswp-btnRow { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
    .dswp-toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
    .dswp-urlRow {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }
    .dswp-input {
      flex: 1;
      min-width: 0;
      height: 32px;
      padding: 0 10px;
      border: 0.5px solid var(--dsw-alias-border-l4);
      border-radius: var(--dsw-radius-md);
      background: var(--dsw-alias-bg-layer-1);
      color: var(--dsw-alias-label-primary);
      font: inherit;
      font-size: 13px;
      line-height: 20px;
    }
    .dswp-input::placeholder { color: var(--dsw-alias-label-tertiary); }
    .dswp-input:focus {
      outline: none;
      border-color: var(--dsw-alias-state-business-primary);
    }
    .dswp-input:focus-visible {
      outline: var(--dsw-focus-ring-width, 2px) solid var(--dswp-focus);
      outline-offset: 1px;
    }
    .dswp-select {
      height: 32px;
      max-width: 200px;
      padding: 0 8px;
      border: 0.5px solid var(--dsw-alias-border-l4);
      border-radius: var(--dsw-radius-md);
      background: var(--dsw-alias-bg-layer-1);
      color: var(--dsw-alias-label-primary);
      font: inherit;
      font-size: 13px;
      line-height: 20px;
      cursor: pointer;
    }
    .dswp-select:focus-visible {
      outline: var(--dsw-focus-ring-width, 2px) solid var(--dswp-focus);
      outline-offset: 1px;
    }
    .dswp-switch {
      position: relative;
      flex: none;
      width: 36px;
      height: 20px;
      padding: 2px;
      border: 0;
      border-radius: 999px;
      background: var(--dsw-alias-border-l3);
      cursor: pointer;
    }
    .dswp-switch[aria-checked="true"] { background: var(--dsw-alias-brand-primary); }
    .dswp-switch:disabled { cursor: not-allowed; opacity: 0.45; }
    .dswp-switch:focus-visible {
      outline: var(--dsw-focus-ring-width, 2px) solid var(--dswp-focus);
      outline-offset: 2px;
    }
    .dswp-switchThumb {
      display: block;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: var(--dsw-alias-label-primary-foreground);
      transition: transform 120ms ease;
    }
    .dswp-switch[aria-checked="false"] .dswp-switchThumb { background: var(--dsw-alias-switch-thumb); }
    .dswp-switch[aria-checked="true"] .dswp-switchThumb { transform: translateX(16px); }
    .dswp-switch::after {
      content: "";
      position: absolute;
      inset: -4px -2px;
      border-radius: 999px;
    }
    .dswp-seg {
      position: relative;
      display: inline-grid;
      grid-auto-flow: column;
      grid-auto-columns: 1fr;
      gap: 2px;
      max-width: 100%;
      padding: 4px;
      border-radius: var(--dsw-radius-md);
      background: var(--dsw-alias-interactive-bg-hover);
    }
    .dswp-segIndicator {
      position: absolute;
      top: 4px;
      left: 4px;
      width: calc((100% - 8px - 2px * (var(--dswp-seg-count) - 1)) / var(--dswp-seg-count));
      height: calc(100% - 8px);
      border-radius: var(--dsw-radius-sm);
      background: var(--dsw-alias-bg-layer-1);
      box-shadow: var(--dsw-elevation-soft);
      transform: translateX(calc(var(--dswp-seg-index) * (100% + 2px)));
      transition: transform 160ms ease;
      pointer-events: none;
    }
    .dswp-segTab {
      position: relative;
      z-index: 1;
      height: 28px;
      padding: 0 12px;
      border: 0;
      border-radius: var(--dsw-radius-sm);
      background: transparent;
      color: var(--dsw-alias-label-secondary);
      font: inherit;
      font-size: 12px;
      line-height: 18px;
      font-weight: 500;
      white-space: nowrap;
      cursor: pointer;
      transition: color 120ms ease;
    }
    .dswp-segTab[aria-checked="true"] { color: var(--dsw-alias-label-primary); }
    .dswp-segTab:hover:not(:disabled) { color: var(--dsw-alias-label-primary); }
    .dswp-segTab:disabled { cursor: not-allowed; opacity: 0.4; }
    .dswp-segTab:focus-visible {
      outline: var(--dsw-focus-ring-width, 2px) solid var(--dswp-focus);
      outline-offset: -2px;
    }
    .dswp-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      min-height: 42px;
      padding: 6px 0;
      min-width: 0;
    }
    .dswp-row[data-disabled="true"] { opacity: 0.55; }
    .dswp-rowText { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .dswp-rowLabel { font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-primary); }
    .dswp-rowHint { font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-tertiary); }
    .dswp-rangeField { display: flex; flex-direction: column; gap: 6px; padding: 6px 0; min-width: 0; }
    .dswp-rangeHead {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 12px;
      min-width: 0;
    }
    .dswp-rangeLabel { font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-primary); }
    .dswp-rangeValue {
      flex: none;
      font-family: var(--ds-font-family-code, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);
      font-size: 11px;
      line-height: 18px;
      color: var(--dsw-alias-label-tertiary);
    }
    .dswp-range {
      width: 100%;
      margin: 0;
      accent-color: var(--dsw-alias-state-business-primary);
      cursor: pointer;
    }
    .dswp-range:disabled { cursor: not-allowed; opacity: 0.45; }
    .dswp-range:focus-visible {
      outline: var(--dsw-focus-ring-width, 2px) solid var(--dswp-focus);
      outline-offset: 4px;
      border-radius: 4px;
    }
    .dswp-hintBox {
      padding: 10px 12px;
      border-radius: var(--dsw-radius-md);
      background: var(--dsw-alias-interactive-bg-hover);
      color: var(--dsw-alias-label-secondary);
      font-size: 12px;
      line-height: 18px;
    }
    .dswp-notice {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      min-width: 0;
      padding: 8px 10px;
      border-radius: var(--dsw-radius-md);
      background: var(--dsw-alias-interactive-bg-hover);
      color: var(--dsw-alias-label-secondary);
      font-size: 12px;
      line-height: 18px;
      overflow-wrap: anywhere;
    }
    .dswp-noticeText { flex: 1; min-width: 0; }
    .dswp-noticeClose {
      display: flex;
      flex: none;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      margin: -2px -2px 0 0;
      padding: 0;
      border: 0;
      border-radius: 50%;
      background: transparent;
      color: inherit;
      font: inherit;
      font-size: 16px;
      line-height: 1;
      cursor: pointer;
      opacity: 0.85;
    }
    .dswp-noticeClose:hover { opacity: 1; background: var(--dsw-alias-interactive-bg-hover); }
    .dswp-noticeClose:focus-visible {
      outline: var(--dsw-focus-ring-width, 2px) solid var(--dswp-focus);
      outline-offset: 1px;
    }
    .dswp-notice[data-tone="error"] {
      background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent);
      color: var(--dsw-alias-state-error-primary);
    }
    .dswp-progress { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
    .dswp-progressHead {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
      min-width: 0;
    }
    .dswp-progressText {
      flex: 1;
      min-width: 0;
      font-size: 12px;
      line-height: 18px;
      color: var(--dsw-alias-label-secondary);
    }
    .dswp-progressTrack {
      height: 6px;
      overflow: hidden;
      border-radius: 999px;
      background: var(--dsw-alias-interactive-bg-hover);
    }
    .dswp-progressBar {
      display: block;
      height: 100%;
      border-radius: inherit;
      background: var(--dsw-alias-state-business-primary);
      transition: width 140ms ease;
    }
    .dswp-themeGrid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(132px, 1fr));
      gap: 10px;
      min-width: 0;
    }
    .dswp-themeCard {
      display: flex;
      flex-direction: column;
      gap: 8px;
      min-width: 0;
      padding: 8px;
      border: 1px solid var(--dsw-alias-border-l2);
      border-radius: var(--dsw-radius-lg);
      background: var(--dsw-alias-bg-layer-1);
      color: var(--dsw-alias-label-primary);
      font: inherit;
      text-align: left;
      cursor: pointer;
    }
    .dswp-themeCard:hover { background: var(--dsw-alias-interactive-bg-hover); }
    .dswp-themeCard[aria-pressed="true"] {
      border-color: var(--dsw-alias-state-business-primary);
      box-shadow: 0 0 0 1px var(--dsw-alias-state-business-primary);
    }
    .dswp-themeCard:focus-visible {
      outline: var(--dsw-focus-ring-width, 2px) solid var(--dswp-focus);
      outline-offset: 2px;
    }
    .dswp-themeSwatch {
      display: flex;
      flex-direction: column;
      gap: 2px;
      overflow: hidden;
      border-radius: var(--dsw-radius-md);
    }
    .dswp-themeSwatchRow { display: flex; height: 22px; }
    .dswp-themeSwatchSidebar { width: 24%; height: 100%; }
    .dswp-themeSwatchSurface {
      display: flex;
      flex: 1;
      align-items: center;
      gap: 5px;
      min-width: 0;
      height: 100%;
      padding: 0 6px;
    }
    .dswp-themeSwatchText { flex: 1; max-width: 60%; height: 4px; border-radius: 2px; }
    .dswp-themeSwatchAccent { flex: none; width: 10px; height: 10px; border-radius: 50%; }
    .dswp-themeName {
      overflow: hidden;
      padding: 0 2px;
      font-size: 13px;
      line-height: 20px;
      font-weight: 500;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .dswp-customPanel {
      display: flex;
      flex-direction: column;
      gap: 12px;
      min-width: 0;
      padding: 14px;
      border: 0.5px solid var(--dsw-alias-border-l3);
      border-radius: var(--dsw-radius-lg);
      background: var(--dsw-alias-bg-layer-1);
    }
    .dswp-colorGrid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 8px;
    }
    .dswp-colorField {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-width: 0;
      padding: 6px 8px;
      border: 0.5px solid var(--dsw-alias-border-l2);
      border-radius: var(--dsw-radius-md);
      background: var(--dsw-alias-bg-layer-2);
    }
    .dswp-colorLabel { font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); }
    .dswp-colorInputWrap { display: flex; align-items: center; gap: 6px; flex: none; }
    .dswp-colorInput {
      width: 28px;
      height: 24px;
      padding: 0;
      border: 0;
      border-radius: 6px;
      background: transparent;
      cursor: pointer;
    }
    .dswp-colorInput::-webkit-color-swatch-wrapper { padding: 0; }
    .dswp-colorInput::-webkit-color-swatch {
      border: 0.5px solid var(--dsw-alias-border-l3);
      border-radius: 6px;
    }
    .dswp-colorInput:focus-visible {
      outline: var(--dsw-focus-ring-width, 2px) solid var(--dswp-focus);
      outline-offset: 2px;
    }
    .dswp-colorValue {
      font-family: var(--ds-font-family-code, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);
      font-size: 11px;
      line-height: 16px;
      color: var(--dsw-alias-label-tertiary);
      text-transform: uppercase;
    }
    .dswp-contrast { margin: 0; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); }
    .dswp-contrast[data-low="true"] { color: var(--dsw-alias-state-error-primary); }
    .dswp-gallery {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
      gap: 10px;
      min-width: 0;
    }
    .dswp-galleryFooter { display: flex; justify-content: center; padding-top: 2px; }
    /* Off-screen cards skip layout, paint, and image decode until they scroll near
       the viewport; the auto keyword remembers each card's real size after its
       first paint. */
    .dswp-thumb {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-width: 0;
      content-visibility: auto;
      contain-intrinsic-size: auto 96px;
    }
    .dswp-thumbButton {
      position: relative;
      display: block;
      width: 100%;
      aspect-ratio: 16 / 10;
      padding: 0;
      overflow: hidden;
      border: 0;
      border-radius: var(--dsw-radius-md);
      background: var(--dsw-alias-bg-layer-2);
      box-shadow: inset 0 0 0 0.5px var(--dsw-alias-border-l3);
      cursor: pointer;
    }
    .dswp-thumbButton:hover { box-shadow: inset 0 0 0 1px var(--dsw-alias-border-l3); }
    .dswp-thumb[data-active="true"] .dswp-thumbButton {
      box-shadow:
        0 0 0 2px var(--dsw-alias-state-business-primary),
        inset 0 0 0 0.5px var(--dsw-alias-border-l3);
    }
    .dswp-thumbButton:focus-visible {
      outline: var(--dsw-focus-ring-width, 2px) solid var(--dswp-focus);
      outline-offset: 2px;
    }
    .dswp-thumbImage { display: block; width: 100%; height: 100%; object-fit: cover; }
    .dswp-thumbMediaBadge {
      position: absolute;
      left: 6px;
      bottom: 6px;
      padding: 0 6px;
      border-radius: 999px;
      background: var(--dsw-alias-bg-overlay);
      color: var(--dsw-alias-label-primary);
      font-size: 10px;
      line-height: 18px;
      box-shadow: var(--dsw-elevation-soft);
      pointer-events: none;
    }
    .dswp-thumbFallback {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
      padding: 6px;
      color: var(--dsw-alias-label-tertiary);
      font-size: 11px;
      line-height: 14px;
      text-align: center;
    }
    .dswp-thumbRemove {
      position: absolute;
      top: 6px;
      right: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      padding: 0;
      border: 0;
      border-radius: 50%;
      background: var(--dsw-alias-bg-overlay);
      color: var(--dsw-alias-label-primary);
      font-size: 16px;
      line-height: 1;
      box-shadow: var(--dsw-elevation-soft);
      cursor: pointer;
    }
    .dswp-thumbRemove[data-armed="true"] {
      width: auto;
      max-width: calc(100% - 12px);
      padding: 0 8px;
      border-radius: 999px;
      box-shadow:
        inset 0 0 0 0.5px var(--dsw-alias-state-error-primary),
        var(--dsw-elevation-soft);
      color: var(--dsw-alias-state-error-primary);
      font-size: 11px;
      font-weight: 500;
      line-height: 20px;
      white-space: nowrap;
    }
    .dswp-thumbRemove:hover { background: var(--dsw-alias-button-floating-hover); }
    .dswp-thumbRemove:focus-visible {
      outline: var(--dsw-focus-ring-width, 2px) solid var(--dswp-focus);
      outline-offset: 2px;
    }
    .dswp-thumbBadge {
      position: absolute;
      top: 6px;
      left: 6px;
      padding: 0 6px;
      border-radius: 999px;
      background: var(--dsw-alias-bg-overlay);
      color: var(--dsw-alias-label-primary);
      font-size: 10px;
      line-height: 18px;
      box-shadow: var(--dsw-elevation-soft);
      pointer-events: none;
    }
    .dswp-thumbName {
      overflow: hidden;
      font-size: 11px;
      line-height: 16px;
      color: var(--dsw-alias-label-secondary);
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .dswp-thumb[data-active="true"] .dswp-thumbName { color: var(--dsw-alias-label-primary); }
    .dswp-empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      min-height: 104px;
      padding: 16px;
      border: 1px dashed var(--dsw-alias-border-l4);
      border-radius: var(--dsw-radius-lg);
      color: var(--dsw-alias-label-tertiary);
      font-size: 12px;
      line-height: 18px;
      text-align: center;
    }
    .dswp-componentPicker { display: flex; flex-wrap: wrap; gap: 8px; }
    .dswp-componentChip {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 1px;
      min-height: 38px;
      padding: 6px 10px;
      border: 1px solid var(--dsw-alias-border-l2);
      border-radius: var(--dsw-radius-md);
      background: transparent;
      color: var(--dsw-alias-label-secondary);
      font: inherit;
      text-align: left;
      cursor: pointer;
    }
    .dswp-componentChip:hover { background: var(--dsw-alias-interactive-bg-hover); }
    .dswp-componentChip[aria-pressed="true"] {
      border-color: var(--dsw-alias-state-business-primary);
      background: var(--dsw-alias-interactive-bg-hover);
      color: var(--dsw-alias-label-primary);
    }
    .dswp-componentChip:focus-visible {
      outline: var(--dsw-focus-ring-width, 2px) solid var(--dswp-focus);
      outline-offset: 2px;
    }
    .dswp-componentChipName { font-size: 12px; line-height: 18px; font-weight: 500; }
    .dswp-componentChipState { font-size: 11px; line-height: 15px; color: var(--dsw-alias-label-tertiary); }
    .dswp-componentPanel {
      display: flex;
      flex-direction: column;
      gap: 10px;
      min-width: 0;
      padding: 12px;
      border: 0.5px solid var(--dsw-alias-border-l2);
      border-radius: var(--dsw-radius-lg);
      background: var(--dsw-alias-bg-layer-2);
    }
    .dswp-footer {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding-top: 4px;
    }
    .dswp-footerNote { margin: 0; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-tertiary); }
    @media (max-width: 560px) {
      .dswp-previewStage { height: 222px; }
      .dswp-pvLayout { grid-template-columns: 66px minmax(0, 1fr); gap: 6px; padding: 6px; }
      .dswp-pvSidebar { padding: 8px 6px; gap: 4px; }
      .dswp-pvNavItem { padding: 3px 5px; font-size: 10px; }
      .dswp-pvTabs { display: none; }
      .dswp-segTab { padding: 0 9px; }
      .dswp-row { gap: 10px; }
    }
    @media (prefers-reduced-motion: reduce) {
      .dswp-page *,
      .dswp-page *::before { transition: none !important; }
    }
    `;
    var GLASS_CSS = `
    body {
      isolation: isolate;
      background-color: var(--dswp-backdrop, transparent) !important;
      background-image: none !important;
    }
    body::before,
    body::after {
      content: "";
      position: fixed;
      inset: 0;
      /* Keep the CSS image/poster layers below the video layer (-2) and below
         every panel material layer (-1). Painting order inside body's stacking
         context follows z-index before DOM order. */
      z-index: -3;
      background-position: center center;
      background-repeat: var(--dswp-wallpaper-repeat, no-repeat);
      background-size: var(--dswp-wallpaper-size, cover);
      filter: var(--dswp-wallpaper-filter, none);
      opacity: 0;
      pointer-events: none;
      transition: opacity var(--dswp-transition, 900ms) ease;
    }
    body::before { background-image: var(--dswp-layer-a, none); opacity: var(--dswp-layer-a-o, 0); }
    body::after { background-image: var(--dswp-layer-b, none); opacity: var(--dswp-layer-b-o, 0); }

    /* A video wallpaper is a real <video> child of <body>: it sits above the CSS
       poster layers (-3) but below the panel material layers (-1) inside #root.
       It must not use -1 itself: those material layers are also -1 and, because
       this video element comes later in DOM order, it would paint over them and
       make every panel look completely transparent. Old layers fade out and are
       removed by the host; pointer events stay with the interface. */
    .dswp-videoLayer {
      position: fixed;
      inset: 0;
      z-index: -2;
      width: 100%;
      height: 100%;
      object-fit: var(--dswp-video-fit, cover);
      object-position: center center;
      opacity: 0;
      pointer-events: none;
      filter: var(--dswp-wallpaper-filter, none);
      transition: opacity var(--dswp-transition, 900ms) ease;
    }

    #root div:has(> [data-shell-overlay]) { background: transparent !important; }

    #root div:has(> [data-slot="sidebar"]) {
      background: transparent !important;
      border-right-color: transparent !important;
    }
    #root [data-slot="sidebar"] > div {
      position: relative;
      background: transparent !important;
      box-shadow: none !important;
    }
    #root [data-slot="sidebar"] > div::before {
      content: "";
      position: absolute;
      inset: 0;
      z-index: -1;
      border-radius: inherit;
      background: var(--dswp-sidebar-bg);
      -webkit-backdrop-filter: var(--dswp-sidebar-filter);
      backdrop-filter: var(--dswp-sidebar-filter);
      box-shadow: var(--dswp-sidebar-shadow);
      pointer-events: none;
    }

    header:has(> [data-conversation-header-leading]) {
      position: relative;
      background: transparent !important;
      border-bottom-color: transparent !important;
      box-shadow: none !important;
    }
    /* The material layer sits at z-index -1 so it stays behind the header's own
       content without creating a stacking context (fixed-position tooltips must
       keep escaping to the viewport). A negative-z layer is painted before the
       ancestor backgrounds, so the conversation root must not paint an opaque
       background of its own; otherwise the header tint would be covered and the
       header control would appear to do nothing. Forcing the root transparent
       keeps the layer visible even when another layer or plugin resets
       --dsw-alias-bg-base to an opaque colour. */
    #root [data-slot="main"] [data-phase] { background: transparent !important; }
    header:has(> [data-conversation-header-leading])::before {
      content: "";
      position: absolute;
      inset: 0;
      z-index: -1;
      border-radius: inherit;
      background: var(--dswp-header-bg);
      -webkit-backdrop-filter: var(--dswp-header-filter);
      backdrop-filter: var(--dswp-header-filter);
      box-shadow: var(--dswp-header-shadow);
      pointer-events: none;
    }
    /*
     * Windows rounds the centre column's top-left corner (16px) and clips its
     * contents. With the surfaces transparent that rounding only shows as a
     * wallpaper notch cut out of the header, so the column is squared off while
     * the wallpaper is painted.
     */
    #root div:has(> div > [data-slot="main"]) {
      border-radius: 0 !important;
    }

    #root div:has(> [data-slot="main"]) {
      position: relative;
      background: transparent !important;
      box-shadow: none !important;
    }
    #root div:has(> [data-slot="main"])::before {
      content: "";
      position: absolute;
      inset: 0;
      /* Start below the conversation header (height published by the host) so the
         header area is tinted once, by the header itself. Two stacked layers would
         make the header look opaque no matter how low its own opacity is set. */
      top: var(--dswp-header-h, 0px);
      z-index: -1;
      border-radius: inherit;
      background: var(--dswp-content-bg);
      -webkit-backdrop-filter: var(--dswp-content-filter);
      backdrop-filter: var(--dswp-content-filter);
      box-shadow: var(--dswp-content-shadow);
      pointer-events: none;
    }

    [data-composer-card] {
      background: transparent !important;
      box-shadow: none !important;
    }
    [data-composer-card]::before {
      content: "";
      position: absolute;
      inset: 0;
      z-index: -1;
      border-radius: inherit;
      background: var(--dswp-composer-bg);
      -webkit-backdrop-filter: var(--dswp-composer-filter);
      backdrop-filter: var(--dswp-composer-filter);
      box-shadow: var(--dswp-composer-shadow);
      pointer-events: none;
    }

    [data-sidebar-right-panel] {
      background: transparent !important;
      box-shadow: none !important;
    }
    /*
     * In fullscreen the panel overlays the conversation. Its material layer must
     * stay inside the panel's own stacking context (otherwise the negative
     * z-index would escape behind the main content), and the panel keeps the
     * host's fullscreen layer so it still covers frame overlays.
     */
    [data-sidebar-right-panel="fullscreen"] {
      isolation: isolate;
      z-index: 40;
    }
    /*
     * The panel element stays mounted while the right column is collapsed; its
     * docked tab bodies slide off-screen but a lone material layer would remain as
     * a frosted slab over the conversation. Paint the material only while the
     * panel is open, so collapsing it leaves nothing behind.
     */
    [data-sidebar-right-panel][data-sidebar-right-open]::before {
      content: "";
      position: absolute;
      inset: 0;
      z-index: -1;
      border-radius: inherit;
      background: var(--dswp-rightbar-bg);
      -webkit-backdrop-filter: var(--dswp-rightbar-filter);
      backdrop-filter: var(--dswp-rightbar-filter);
      box-shadow: var(--dswp-rightbar-shadow);
      pointer-events: none;
    }

    /*
     * Dialogs keep their tint, sheen, and shadow on the panel itself but do not
     * get a second backdrop-filter: their mask already blurs the page, and a
     * filter on the dialog would become the containing block for the tooltips
     * that DSH renders in place inside dialogs. Menu surfaces already blur
     * through their own inner material layer.
     */
    body > :not(#root) [role="dialog"] {
      background: var(--dswp-overlays-bg) !important;
      box-shadow: var(--dswp-overlays-shadow) !important;
    }

    html[data-windows-titlebar] #root div:has(> [data-shell-overlay])::before {
      background: var(--dswp-titlebar-bg) !important;
      -webkit-backdrop-filter: var(--dswp-titlebar-filter) !important;
      backdrop-filter: var(--dswp-titlebar-filter) !important;
      box-shadow: var(--dswp-titlebar-shadow) !important;
    }

    @media (prefers-reduced-motion: reduce) {
      body::before,
      body::after,
      .dswp-videoLayer { transition-duration: 0s !important; }
    }
    `;

    // src/client/ui/helpers.js
    var React = __toESM(require("react"), 1);
    var h = React.createElement;
    function cx(...values) {
      return values.filter(Boolean).join(" ");
    }
    function cssUrl(url) {
      return `url(${JSON.stringify(String(url))})`;
    }

    // src/client/ui/host.js
    var { useEffect, useSyncExternalStore } = React2;
    var { useRef } = React2;
    function WallpaperHost({ store }) {
      const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
      const active = isWallpaperActive(snapshot);
      const slideshow = snapshot.settings.wallpaper.slideshow;
      const count = snapshot.images.length;
      const activeId = snapshot.settings.wallpaper.activeId;
      const image = snapshot.activeImage;
      const imageId = image?.id ?? null;
      const imageMedia = image?.media ?? null;
      const poster = image?.thumbSrc ?? null;
      const videoSrc = snapshot.activeVideoSrc;
      const playbackRate = snapshot.settings.wallpaper.video.playbackRate;
      const transitionRef = useRef(900);
      const rateRef = useRef(playbackRate);
      const layersRef = useRef([]);
      transitionRef.current = slideshow.transitionMs;
      rateRef.current = playbackRate;
      const removeLayer = (layer) => {
        if (layer.timer) clearTimeout(layer.timer);
        layer.timer = 0;
        try {
          layer.el.pause();
        } catch {
        }
        layer.el.removeAttribute("src");
        try {
          layer.el.load();
        } catch {
        }
        if (layer.el.isConnected) layer.el.remove();
        const index = layersRef.current.indexOf(layer);
        if (index >= 0) layersRef.current.splice(index, 1);
      };
      const playLayer = (layer) => {
        try {
          const result = layer.el.play();
          if (result && typeof result.catch === "function") result.catch(() => {
          });
        } catch {
        }
      };
      useEffect(() => {
        if (typeof document === "undefined" || typeof window === "undefined") return void 0;
        const layers = layersRef.current;
        if (!active) {
          for (const layer2 of [...layers]) removeLayer(layer2);
          return void 0;
        }
        for (const layer2 of layers) {
          layer2.current = false;
          try {
            layer2.el.pause();
          } catch {
          }
          layer2.el.style.opacity = "0";
          if (layer2.timer) clearTimeout(layer2.timer);
          layer2.timer = setTimeout(() => {
            removeLayer(layer2);
          }, transitionRef.current + 150);
        }
        if (imageMedia !== "video" || typeof videoSrc !== "string" || videoSrc === "") return void 0;
        const video = document.createElement("video");
        video.className = "dswp-videoLayer";
        video.muted = true;
        video.defaultMuted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = "auto";
        video.controls = false;
        video.disablePictureInPicture = true;
        video.disableRemotePlayback = true;
        video.tabIndex = -1;
        video.setAttribute("muted", "");
        video.setAttribute("playsinline", "");
        video.setAttribute("aria-hidden", "true");
        if (poster) video.poster = poster;
        video.style.opacity = "0";
        video.src = videoSrc;
        video.playbackRate = rateRef.current;
        video.defaultPlaybackRate = rateRef.current;
        video.addEventListener("loadedmetadata", () => {
          video.playbackRate = rateRef.current;
        }, { once: true });
        const layer = { el: video, current: true, timer: 0 };
        layers.push(layer);
        document.body.appendChild(video);
        playLayer(layer);
        const reveal = () => {
          if (layer.current && layersRef.current.includes(layer)) video.style.opacity = "1";
        };
        if (typeof window.requestAnimationFrame === "function") window.requestAnimationFrame(reveal);
        else reveal();
        return void 0;
      }, [active, imageId, imageMedia, videoSrc, poster]);
      useEffect(() => {
        if (typeof document === "undefined") return void 0;
        const resume = () => {
          for (const layer of layersRef.current) {
            if (layer.current) playLayer(layer);
          }
        };
        document.addEventListener("pointerdown", resume, { capture: true, passive: true });
        document.addEventListener("keydown", resume, { capture: true });
        return () => {
          document.removeEventListener("pointerdown", resume, { capture: true });
          document.removeEventListener("keydown", resume, { capture: true });
        };
      }, []);
      useEffect(() => {
        for (const layer of layersRef.current) {
          layer.el.playbackRate = playbackRate;
          layer.el.defaultPlaybackRate = playbackRate;
        }
      }, [playbackRate]);
      useEffect(() => {
        if (typeof document === "undefined") return void 0;
        const onVisibility = () => {
          if (document.visibilityState === "hidden") {
            for (const layer of layersRef.current) {
              try {
                layer.el.pause();
              } catch {
              }
            }
          } else {
            for (const layer of layersRef.current) {
              if (layer.current) playLayer(layer);
            }
          }
        };
        document.addEventListener("visibilitychange", onVisibility);
        return () => {
          document.removeEventListener("visibilitychange", onVisibility);
        };
      }, []);
      useEffect(() => () => {
        for (const layer of [...layersRef.current]) removeLayer(layer);
      }, []);
      useEffect(() => {
        if (!active || !slideshow.enabled || count < 2) return void 0;
        const intervalMs = Math.max(5, Math.round(slideshow.intervalSec)) * 1e3;
        const timer = setInterval(() => {
          if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
          void store.nextImage();
        }, intervalMs);
        return () => {
          clearInterval(timer);
        };
      }, [active, slideshow.enabled, slideshow.intervalSec, count, store, activeId]);
      useEffect(() => {
        if (!active) return void 0;
        if (typeof document === "undefined" || typeof ResizeObserver === "undefined") return void 0;
        const root = document.documentElement;
        let header = null;
        let frame = 0;
        const write = () => {
          frame = 0;
          if (header === null || !header.isConnected) {
            root.style.removeProperty("--dswp-header-h");
            return;
          }
          root.style.setProperty("--dswp-header-h", `${Math.round(header.getBoundingClientRect().height)}px`);
        };
        const schedule = () => {
          if (frame !== 0) return;
          frame = window.requestAnimationFrame(write);
        };
        const sizeObserver = new ResizeObserver(schedule);
        const bind = () => {
          const next = document.querySelector("header:has(> [data-conversation-header-leading])");
          if (next === header) {
            schedule();
            return;
          }
          if (header !== null) sizeObserver.unobserve(header);
          header = next;
          if (header !== null) sizeObserver.observe(header);
          schedule();
        };
        bind();
        const mutations = new MutationObserver(() => {
          if (header !== null && header.isConnected) return;
          bind();
        });
        mutations.observe(document.body, { childList: true, subtree: true });
        return () => {
          if (frame !== 0) window.cancelAnimationFrame(frame);
          mutations.disconnect();
          sizeObserver.disconnect();
          root.style.removeProperty("--dswp-header-h");
        };
      }, [active]);
      return h(
        React2.Fragment,
        null,
        h("style", { "data-dsh-wallpaper": "page" }, APP_CSS),
        active ? h("style", { "data-dsh-wallpaper": "glass" }, GLASS_CSS) : null
      );
    }

    // src/client/ui/icon.js
    var React3 = __toESM(require("react"), 1);
    function WallpaperIcon({ size = 16 } = {}) {
      const dimension = Number(size) > 0 ? Number(size) : 16;
      return h(
        "svg",
        {
          viewBox: "0 0 16 16",
          width: dimension,
          height: dimension,
          fill: "none",
          "aria-hidden": true,
          focusable: "false",
          style: { display: "block" }
        },
        h("rect", {
          x: 2.2,
          y: 2.7,
          width: 11.6,
          height: 10.6,
          rx: 2.2,
          stroke: "currentColor",
          strokeWidth: 1.3
        }),
        h("circle", { cx: 5.7, cy: 6.1, r: 1.1, fill: "currentColor" }),
        h("path", {
          d: "M2.9 12.1 6.2 8.4l2.2 2.2 1.8-1.8 2.9 3.1",
          stroke: "currentColor",
          strokeWidth: 1.3,
          strokeLinecap: "round",
          strokeLinejoin: "round"
        })
      );
    }

    // src/client/ui/page.js
    var React6 = __toESM(require("react"), 1);

    // src/client/ui/controls.js
    var React4 = __toESM(require("react"), 1);
    var { useEffect: useEffect2, useId, useRef: useRef2, useState } = React4;
    function Switch({ checked, onChange, label, disabled = false }) {
      return h("button", {
        type: "button",
        role: "switch",
        "aria-checked": checked,
        "aria-label": label,
        title: label,
        disabled,
        className: "dswp-switch",
        onClick: () => {
          onChange(!checked);
        }
      }, h("span", { className: "dswp-switchThumb", "aria-hidden": true }));
    }
    function Segmented({ value, options, onChange, label, disabled = false, className }) {
      const selected = Math.max(0, options.findIndex((option) => option.value === value));
      const tabs = useRef2([]);
      const walk = (from, direction) => {
        const count = options.length;
        for (let offset = 1; offset <= count; offset += 1) {
          const index = (from + direction * offset + count * count) % count;
          const option = options[index];
          if (option !== void 0 && option.disabled !== true) return index;
        }
        return -1;
      };
      const onKeyDown = (event) => {
        if (disabled) return;
        let target = -1;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") target = walk(selected, 1);
        else if (event.key === "ArrowLeft" || event.key === "ArrowUp") target = walk(selected, -1);
        else if (event.key === "Home") target = walk(-1, 1);
        else if (event.key === "End") target = walk(options.length, -1);
        if (target < 0 || options[target] === void 0) return;
        event.preventDefault();
        onChange(options[target].value);
        tabs.current[target]?.focus();
      };
      return h(
        "div",
        {
          className: cx("dswp-seg", className),
          role: "radiogroup",
          "aria-label": label,
          style: { "--dswp-seg-count": String(options.length), "--dswp-seg-index": String(selected) }
        },
        options.map((option, index) => h("button", {
          key: option.value,
          ref: (node) => {
            tabs.current[index] = node;
          },
          type: "button",
          role: "radio",
          className: "dswp-segTab",
          "aria-checked": option.value === value,
          tabIndex: !disabled && option.value === value ? 0 : -1,
          disabled: disabled || option.disabled === true,
          title: option.title,
          onClick: () => {
            if (option.value !== value) onChange(option.value);
          },
          onKeyDown
        }, option.label))
      );
    }
    function RangeField({ label, value, min, max, step, format, onChange, disabled = false }) {
      const id = useId();
      const text = format(value);
      return h(
        "div",
        { className: "dswp-rangeField" },
        h(
          "div",
          { className: "dswp-rangeHead" },
          h("label", { htmlFor: id, className: "dswp-rangeLabel" }, label),
          h("output", { htmlFor: id, className: "dswp-rangeValue" }, text)
        ),
        h("input", {
          id,
          type: "range",
          className: "dswp-range",
          min,
          max,
          step,
          value,
          disabled,
          "aria-valuetext": text,
          onChange: (event) => {
            onChange(Number(event.target.value));
          }
        })
      );
    }
    function ColorField({ label, value, onChange, describedBy }) {
      const id = useId();
      return h(
        "label",
        { className: "dswp-colorField", htmlFor: id },
        h("span", { className: "dswp-colorLabel" }, label),
        h(
          "span",
          { className: "dswp-colorInputWrap" },
          h("input", {
            id,
            type: "color",
            className: "dswp-colorInput",
            value,
            "aria-label": label,
            "aria-describedby": describedBy,
            onChange: (event) => {
              onChange(event.target.value);
            }
          }),
          h("span", { className: "dswp-colorValue" }, value.toUpperCase())
        )
      );
    }
    function RemoveButton({ label, confirmLabel, title, onRemove }) {
      const [armed, setArmed] = useState(false);
      useEffect2(() => {
        if (!armed) return void 0;
        const timer = setTimeout(() => {
          setArmed(false);
        }, 4e3);
        return () => {
          clearTimeout(timer);
        };
      }, [armed]);
      return h("button", {
        type: "button",
        className: "dswp-thumbRemove",
        "data-armed": armed || void 0,
        "aria-label": armed ? confirmLabel : label,
        "aria-live": "polite",
        title: armed ? confirmLabel : title,
        onClick: () => {
          if (armed) {
            setArmed(false);
            onRemove();
          } else {
            setArmed(true);
          }
        }
      }, armed ? confirmLabel : h("span", { "aria-hidden": true }, "×"));
    }
    function ConfirmButton({ label, confirmLabel, onConfirm, disabled = false, className, title }) {
      const [armed, setArmed] = useState(false);
      useEffect2(() => {
        if (!armed) return void 0;
        const timer = setTimeout(() => {
          setArmed(false);
        }, 5e3);
        return () => {
          clearTimeout(timer);
        };
      }, [armed]);
      return h("button", {
        type: "button",
        className: cx("dswp-btn", className),
        disabled,
        title,
        "data-armed": armed || void 0,
        "aria-live": "polite",
        onClick: () => {
          if (armed) {
            setArmed(false);
            onConfirm();
          } else {
            setArmed(true);
          }
        }
      }, armed ? confirmLabel : label);
    }
    function ThumbImage({ src, fallback }) {
      const [failed, setFailed] = useState(false);
      useEffect2(() => {
        setFailed(false);
      }, [src]);
      if (failed || typeof src !== "string" || src === "") {
        return h("span", { className: "dswp-thumbFallback" }, fallback);
      }
      return h("img", {
        className: "dswp-thumbImage",
        src,
        alt: "",
        loading: "lazy",
        decoding: "async",
        fetchPriority: "low",
        draggable: false,
        onError: () => {
          setFailed(true);
        }
      });
    }

    // src/client/ui/preview.js
    var React5 = __toESM(require("react"), 1);
    var FIT_STYLE = {
      cover: { size: "cover", repeat: "no-repeat" },
      contain: { size: "contain", repeat: "no-repeat" },
      tile: { size: "auto", repeat: "repeat" }
    };
    function PreviewStage({ t, settings, snapshot, scheme }) {
      const palette = resolvePalette(settings.theme.presetId, settings.theme.custom, scheme);
      const image = snapshot.activeImage;
      const showWallpaper = settings.wallpaper.enabled && image !== null;
      const previewSrc = image === null ? null : image.media === "video" ? image.thumbSrc : image.src;
      const fit = FIT_STYLE[settings.wallpaper.fit] ?? FIT_STYLE.cover;
      const accentFill = ensureContrast(palette.accent, "#ffffff", 4.5);
      const accentText = ensureContrast(palette.accent, palette.surface, 4.5);
      const surfaceStyle = (id) => {
        const effect = showWallpaper ? resolveEffect(settings, id) : defaultEffectFor("solid");
        const surface = resolveSurface(scheme, palette, effect, id);
        return {
          background: surface.background,
          backdropFilter: surface.filter,
          WebkitBackdropFilter: surface.filter,
          boxShadow: surface.boxShadow
        };
      };
      const stageStyle = {
        background: palette.bg,
        color: palette.text,
        "--dswp-pv-accent-fill": accentFill,
        "--dswp-pv-accent-text": accentText,
        "--dswp-pv-nav-active": mix(palette.sidebar, palette.accent, 0.14)
      };
      return h(
        "div",
        {
          className: "dswp-previewStage",
          style: stageStyle,
          "aria-hidden": "true"
        },
        showWallpaper && typeof previewSrc === "string" && previewSrc !== "" ? h("div", {
          className: "dswp-pvWallpaper",
          style: {
            backgroundImage: cssUrl(previewSrc),
            backgroundSize: fit.size,
            backgroundRepeat: fit.repeat,
            filter: `brightness(${settings.wallpaper.brightness})`
          }
        }) : null,
        showWallpaper && image.media === "video" ? h("span", { className: "dswp-pvVideoBadge" }, t("preview.videoBadge")) : null,
        h(
          "div",
          { className: "dswp-pvLayout" },
          h(
            "div",
            { className: "dswp-pvSidebar", style: surfaceStyle("sidebar") },
            h(
              "div",
              { className: "dswp-pvBrand" },
              h("span", { className: "dswp-pvBrandDot" }),
              h("span", null, "DSH")
            ),
            h(
              "div",
              { className: "dswp-pvNav" },
              h("span", { className: "dswp-pvNavItem", "data-active": true }, t("preview.sample.session")),
              h("span", { className: "dswp-pvNavItem" }, t("preview.sample.workspace")),
              h("span", { className: "dswp-pvNavItem" }, t("preview.sample.newSession"))
            )
          ),
          h(
            "div",
            { className: "dswp-pvMain", style: surfaceStyle("content") },
            h(
              "div",
              { className: "dswp-pvHeader", style: surfaceStyle("header") },
              h("span", { className: "dswp-pvTitle" }, t("preview.sample.session")),
              h(
                "span",
                { className: "dswp-pvTabs" },
                h("span", { className: "dswp-pvTabActive" }, t("preview.sample.chat")),
                h("span", null, t("preview.sample.trajectory"))
              )
            ),
            h(
              "div",
              { className: "dswp-pvConversation" },
              h("div", { className: "dswp-pvAssistant" }, t("preview.sample.assistant")),
              h("div", {
                className: "dswp-pvBubble",
                style: {
                  background: mix(palette.surface, palette.accent, 0.16),
                  boxShadow: `inset 0 0 0 1px ${rgba(palette.text, 0.08)}`
                }
              }, t("preview.sample.user"))
            ),
            h(
              "div",
              { className: "dswp-pvComposer", style: surfaceStyle("composer") },
              h("span", { className: "dswp-pvComposerPlaceholder" }, t("preview.sample.composer")),
              h("span", { className: "dswp-pvSend" }, "↑")
            )
          )
        )
      );
    }

    // src/client/ui/page.js
    var { useEffect: useEffect3, useId: useId2, useRef: useRef3, useState: useState2, useSyncExternalStore: useSyncExternalStore2 } = React6;
    var THEME_FIELDS = ["bg", "surface", "sidebar", "text", "accent"];
    var COMPONENT_MODE_OPTIONS = ["solid", "none", "frosted", "liquid"];
    var SELF_DISMISSING_NOTICES = /* @__PURE__ */ new Set([
      "imported",
      "urlAdded",
      "imagesCleared",
      "removed",
      "urlExists",
      "noImagesFound",
      "optimizeCancelled"
    ]);
    function percent(value) {
      return `${Math.round(value)}%`;
    }
    function px(value) {
      return `${Math.round(value)} px`;
    }
    function ms(value) {
      return `${Math.round(value)} ms`;
    }
    function rate(value) {
      return `${Number(Number(value).toFixed(2))}×`;
    }
    function paramFields(t, effect) {
      if (effect.mode === "solid") return [];
      const fields = [{
        key: "opacity",
        label: t("effect.opacity"),
        value: Math.round(effect.opacity * 100),
        min: 25,
        max: 100,
        step: 1,
        format: percent,
        toValue: (value) => value / 100
      }];
      if (effect.mode !== "none") {
        fields.push({
          key: "blur",
          label: t("effect.blur"),
          value: effect.blur,
          min: 0,
          max: 40,
          step: 1,
          format: px,
          toValue: (value) => value
        }, {
          key: "saturation",
          label: t("effect.saturation"),
          value: Math.round(effect.saturation * 100),
          min: 100,
          max: 250,
          step: 5,
          format: percent,
          toValue: (value) => value / 100
        });
      }
      if (effect.mode === "liquid") {
        fields.push({
          key: "highlight",
          label: t("effect.highlight"),
          value: Math.round(effect.highlight * 100),
          min: 0,
          max: 100,
          step: 1,
          format: percent,
          toValue: (value) => value / 100
        });
      }
      fields.push({
        key: "border",
        label: t("effect.border"),
        value: Math.round(effect.border * 100),
        min: 0,
        max: 100,
        step: 1,
        format: percent,
        toValue: (value) => value / 100
      }, {
        key: "shadow",
        label: t("effect.shadow"),
        value: Math.round(effect.shadow * 100),
        min: 0,
        max: 100,
        step: 1,
        format: percent,
        toValue: (value) => value / 100
      });
      return fields;
    }
    function ParamSliders({ t, effect, onChange }) {
      return h(React6.Fragment, null, paramFields(t, effect).map((field) => h(RangeField, {
        key: field.key,
        label: field.label,
        value: field.value,
        min: field.min,
        max: field.max,
        step: field.step,
        format: field.format,
        onChange: (value) => {
          onChange(field.key, field.toValue(value));
        }
      })));
    }
    function ThemeSwatch({ light, dark }) {
      return h(
        "span",
        { className: "dswp-themeSwatch", "aria-hidden": true },
        [light, dark].map((palette, index) => h(
          "span",
          {
            key: index,
            className: "dswp-themeSwatchRow",
            style: { background: palette.bg }
          },
          h("span", { className: "dswp-themeSwatchSidebar", style: { background: palette.sidebar } }),
          h(
            "span",
            { className: "dswp-themeSwatchSurface", style: { background: palette.surface } },
            h("span", { className: "dswp-themeSwatchText", style: { background: palette.text } }),
            h("span", { className: "dswp-themeSwatchAccent", style: { background: palette.accent } })
          )
        ))
      );
    }
    function WallpaperPage({ t, close, store }) {
      const snapshot = useSyncExternalStore2(store.subscribe, store.getSnapshot, store.getSnapshot);
      const { settings, images, scheme } = snapshot;
      const [previewScheme, setPreviewScheme] = useState2(scheme);
      const [urlValue2, setUrlValue] = useState2("");
      const [selectedComponent, setSelectedComponent] = useState2("sidebar");
      const [pendingFocus, setPendingFocus] = useState2(null);
      const [visibleCount, setVisibleCount] = useState2(GALLERY_PAGE_SIZE);
      const fileInput = useRef3(null);
      const folderInput = useRef3(null);
      const addFileButtonRef = useRef3(null);
      const thumbRefs = useRef3(/* @__PURE__ */ new Map());
      const tabRefs = useRef3(/* @__PURE__ */ new Map());
      const contrastId = useId2();
      const contrastStatusId = useId2();
      useEffect3(() => {
        setPreviewScheme(scheme);
      }, [scheme]);
      useEffect3(() => {
        const input = folderInput.current;
        if (input === null) return;
        input.setAttribute("webkitdirectory", "");
        input.setAttribute("directory", "");
      }, []);
      const busy = snapshot.importing !== null;
      const themeId = settings.theme.presetId;
      const isCustomTheme = themeId === CUSTOM_PRESET_ID;
      const slideshow = settings.wallpaper.slideshow;
      const activeImage = snapshot.activeImage;
      const videoSettings = settings.wallpaper.video;
      const hasVideos = images.some((image) => image.media === "video");
      const activeVideo = activeImage !== null && activeImage.media === "video";
      const activeRemoteVideo = activeVideo && activeImage.kind === "url";
      const localVideoActive = activeVideo && !activeRemoteVideo;
      const videoNeedsOptimize = localVideoActive && videoOptimizationApplies(activeImage, videoSettings);
      const videoOptimized = activeVideo && hasMatchingOptimizedCopy(activeImage, videoSettings);
      const transcode = snapshot.transcode ?? null;
      const optimizingActive = transcode !== null && activeImage !== null && transcode.imageId === activeImage.id;
      const transcodePercent = transcode === null ? 0 : Math.min(100, Math.round((transcode.progress ?? 0) * 100));
      const canSlideshow = images.length >= 2;
      const wallpaperShown = snapshot.wallpaperActive;
      const themeLabel = t(`theme.preset.${themeId}.name`);
      const effectLabel = t(`effect.mode.${settings.effect.mode}`);
      const previewMeta = activeImage === null ? t("preview.metaNoWallpaper", { theme: themeLabel }) : wallpaperShown ? t("preview.meta", {
        theme: themeLabel,
        wallpaper: activeImage.name,
        effect: effectLabel
      }) : t("preview.metaDisabled", { theme: themeLabel, wallpaper: activeImage.name });
      const pickFiles = (kind) => (event) => {
        const files = Array.from(event.target.files ?? []);
        event.target.value = "";
        if (files.length > 0) void store.addFiles(files, kind);
      };
      const openPicker = (ref) => () => {
        if (busy) return;
        ref.current?.click();
      };
      const addUrl = async () => {
        const raw = urlValue2.trim();
        if (raw === "" || busy) return;
        const accepted = await store.addImageUrl(raw);
        if (accepted) setUrlValue("");
      };
      const importing = snapshot.importing;
      const importingText = importing === null ? "" : importing.mode === "url" ? t("wallpaper.urlChecking") : t("wallpaper.importing", { done: importing.done, total: importing.total });
      const importingPercent = importing === null || importing.total <= 0 ? 0 : Math.min(100, Math.round(importing.done / importing.total * 100));
      const notice = snapshot.notice;
      const noticeText = notice === null ? "" : t(`status.${notice.code}`, notice.params ?? {});
      const activeTab = UI_TABS.includes(settings.ui.tab) ? settings.ui.tab : "theme";
      useEffect3(() => {
        if (notice === null || notice.tone === "error" || !SELF_DISMISSING_NOTICES.has(notice.code)) return void 0;
        const timer = setTimeout(() => {
          store.dismissNotice();
        }, 8e3);
        return () => {
          clearTimeout(timer);
        };
      }, [notice, store]);
      useEffect3(() => {
        if (pendingFocus === null) return void 0;
        const target = pendingFocus === "add" ? addFileButtonRef.current : thumbRefs.current.get(pendingFocus);
        if (target && typeof target.focus === "function") target.focus();
        setPendingFocus(null);
        return void 0;
      }, [pendingFocus, images]);
      const previewCard = h(
        "div",
        { className: "dswp-previewCard" },
        h(
          "div",
          { className: "dswp-inlineHead" },
          h("h3", { className: "dswp-previewTitle" }, t("preview.title")),
          h(
            "div",
            { className: "dswp-previewControls" },
            h(Segmented, {
              value: previewScheme,
              options: [
                { value: "light", label: t("preview.light") },
                { value: "dark", label: t("preview.dark") }
              ],
              onChange: setPreviewScheme,
              label: t("preview.schemeLabel")
            }),
            typeof close === "function" ? h("button", {
              type: "button",
              className: "dswp-btn dswp-btnOutline dswp-btnSmall",
              onClick: () => {
                close();
              }
            }, t("preview.closeSettings")) : null
          )
        ),
        h(PreviewStage, { t, settings, snapshot, scheme: previewScheme }),
        h("p", { className: "dswp-previewMeta" }, previewMeta),
        h("p", { className: "dswp-previewMeta" }, t("preview.note"))
      );
      const renderThemeCard = (id) => {
        const light = resolvePalette(id, settings.theme.custom, "light");
        const dark = resolvePalette(id, settings.theme.custom, "dark");
        return h(
          "button",
          {
            key: id,
            type: "button",
            className: "dswp-themeCard",
            "aria-pressed": themeId === id,
            onClick: () => {
              store.setPreset(id);
            }
          },
          h(ThemeSwatch, { light, dark }),
          h("span", { className: "dswp-themeName" }, t(`theme.preset.${id}.name`))
        );
      };
      const customPalette = resolvePalette(CUSTOM_PRESET_ID, settings.theme.custom, previewScheme);
      const contrast = paletteContrast(customPalette);
      const contrastLow = contrast.minimum < 4.5;
      const contrastText = t("theme.custom.contrast", {
        scheme: t(`theme.scheme.${previewScheme}`),
        bg: contrast.bg.toFixed(1),
        surface: contrast.surface.toFixed(1),
        sidebar: contrast.sidebar.toFixed(1)
      });
      const customEditor = isCustomTheme ? h(
        "div",
        { className: "dswp-customPanel" },
        h(
          "div",
          { className: "dswp-inlineHead" },
          h("h4", { className: "dswp-subheading" }, t("theme.customEditor")),
          h("span", { className: "dswp-muted dswp-small" }, t("theme.custom.editing", {
            scheme: t(`theme.scheme.${previewScheme}`)
          }))
        ),
        h("div", { className: "dswp-colorGrid" }, THEME_FIELDS.map((field) => h(ColorField, {
          key: field,
          label: t(`theme.field.${field}`),
          value: customPalette[field],
          describedBy: `${contrastId} ${contrastStatusId}`,
          onChange: (hex) => {
            store.setCustomColor(previewScheme, field, hex);
          }
        }))),
        h("p", { id: contrastId, className: "dswp-contrast", "data-low": contrastLow ? "true" : void 0 }, contrastText),
        h(
          "p",
          { id: contrastStatusId, className: "dswp-contrast", "data-low": contrastLow ? "true" : void 0 },
          t(contrastLow ? "theme.custom.contrastLow" : "theme.custom.contrastGood")
        ),
        h("p", { className: "dswp-previewMeta" }, t("theme.custom.accentNote")),
        h(
          "div",
          { className: "dswp-btnRow" },
          h("button", {
            type: "button",
            className: "dswp-btn dswp-btnOutline dswp-btnSmall",
            onClick: () => {
              store.resetCustomPalette();
            }
          }, t("theme.custom.reset"))
        )
      ) : null;
      const themeSection = h(
        "section",
        { className: "dswp-section" },
        h(
          "div",
          { className: "dswp-sectionHead" },
          h("h3", { className: "dswp-sectionHeading" }, t("theme.heading")),
          h("p", { className: "dswp-sectionDesc" }, t("theme.desc"))
        ),
        h(
          "div",
          { className: "dswp-themeGrid" },
          PRESETS.map((preset) => preset.id).concat(CUSTOM_PRESET_ID).map(renderThemeCard)
        ),
        h("p", { className: "dswp-sectionDesc" }, t(`theme.preset.${themeId}.desc`)),
        isCustomTheme ? customEditor : h(
          "div",
          { className: "dswp-btnRow" },
          h("button", {
            type: "button",
            className: "dswp-btn dswp-btnOutline dswp-btnSmall",
            onClick: () => {
              store.copyCurrentToCustom();
            }
          }, t("theme.copyToCustom"))
        )
      );
      const renderThumb = (image) => {
        const active = image.id === settings.wallpaper.activeId;
        return h(
          "div",
          {
            key: image.id,
            className: "dswp-thumb",
            "data-active": active ? "true" : void 0
          },
          h(
            "button",
            {
              ref: (node) => {
                if (node) thumbRefs.current.set(image.id, node);
                else thumbRefs.current.delete(image.id);
              },
              type: "button",
              className: "dswp-thumbButton",
              "aria-pressed": active,
              "aria-label": t("wallpaper.selectAria", { name: image.name }),
              title: image.path || image.name,
              onClick: () => {
                store.setActiveImage(image.id);
              }
            },
            h(ThumbImage, {
              src: image.thumbSrc ?? (image.media === "image" ? image.src : null),
              fallback: image.media === "video" ? t("wallpaper.videoFallback") : t("wallpaper.broken")
            }),
            image.media === "video" ? h("span", { className: "dswp-thumbMediaBadge", "aria-hidden": true }, t("wallpaper.videoBadge")) : null
          ),
          active ? h("span", { className: "dswp-thumbBadge" }, t("wallpaper.currentBadge")) : null,
          h(RemoveButton, {
            label: t("wallpaper.removeAria", { name: image.name }),
            confirmLabel: t("wallpaper.removeConfirm"),
            title: t("wallpaper.removeTitle"),
            onRemove: () => {
              const index = images.findIndex((entry) => entry.id === image.id);
              const next = images[index + 1]?.id ?? images[index - 1]?.id ?? "add";
              setPendingFocus(next);
              void store.removeImage(image.id);
            }
          }),
          h("span", { className: "dswp-thumbName", title: image.path || image.name }, image.name)
        );
      };
      const visibleLimit = Math.min(Math.max(visibleCount, GALLERY_PAGE_SIZE), Math.max(images.length, GALLERY_PAGE_SIZE));
      const visibleThumbnails = images.slice(0, visibleLimit).map(renderThumb);
      const hasMoreImages = images.length > visibleLimit;
      const library = !snapshot.imagesReady ? h("p", { className: "dswp-previewMeta" }, t("wallpaper.libraryLoading")) : images.length === 0 ? h(
        "div",
        { className: "dswp-empty" },
        h("span", { className: "dswp-rowLabel" }, t("wallpaper.empty")),
        h("span", null, t("wallpaper.emptyHint"))
      ) : h(
        React6.Fragment,
        null,
        h(
          "p",
          { className: "dswp-previewMeta" },
          `${t("wallpaper.count", { count: images.length, max: MAX_IMAGES })} · ${t("wallpaper.pickHint")}`
        ),
        h("div", { className: "dswp-gallery" }, visibleThumbnails),
        hasMoreImages ? h(
          "div",
          { className: "dswp-galleryFooter" },
          h("button", {
            type: "button",
            className: "dswp-btn dswp-btnOutline dswp-btnSmall",
            onClick: () => {
              setVisibleCount((count) => count + GALLERY_PAGE_SIZE);
            }
          }, t("wallpaper.loadMore", { shown: visibleThumbnails.length, total: images.length }))
        ) : null
      );
      const progress = importing !== null ? h(
        "div",
        { className: "dswp-progress" },
        h(
          "div",
          { className: "dswp-progressHead" },
          h("span", { className: "dswp-progressText", role: "status", "aria-live": "polite" }, importingText),
          importing.mode === "files" ? h("button", {
            type: "button",
            className: "dswp-btn dswp-btnOutline dswp-btnSmall",
            onClick: () => {
              store.cancelImport();
            }
          }, t("wallpaper.cancelImport")) : null
        ),
        importing.mode === "files" ? h("div", {
          className: "dswp-progressTrack",
          role: "progressbar",
          "aria-label": importingText,
          "aria-valuemin": 0,
          "aria-valuemax": importing.total,
          "aria-valuenow": importing.done
        }, h("span", { className: "dswp-progressBar", style: { width: `${importingPercent}%` } })) : null
      ) : null;
      const advancingStatus = snapshot.advancing ? h("p", { className: "dswp-previewMeta", role: "status" }, t("wallpaper.preparingNext")) : null;
      const transcodeProgress = optimizingActive ? h(
        "div",
        { className: "dswp-progress" },
        h(
          "div",
          { className: "dswp-progressHead" },
          h(
            "span",
            { className: "dswp-progressText", role: "status", "aria-live": "polite" },
            t("wallpaper.optimizing", { percent: transcodePercent })
          ),
          h("button", {
            type: "button",
            className: "dswp-btn dswp-btnOutline dswp-btnSmall",
            onClick: () => {
              store.cancelTranscode();
            }
          }, t("wallpaper.cancelOptimize"))
        ),
        h("div", {
          className: "dswp-progressTrack",
          role: "progressbar",
          "aria-label": t("wallpaper.optimizing", { percent: transcodePercent }),
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": transcodePercent
        }, h("span", { className: "dswp-progressBar", style: { width: `${transcodePercent}%` } }))
      ) : null;
      const videoControls = hasVideos ? h(
        "div",
        { className: "dswp-subsection" },
        h("h4", { className: "dswp-subheading" }, t("wallpaper.videoHeading")),
        h("p", { className: "dswp-sectionDesc" }, t("wallpaper.videoDesc")),
        h(RangeField, {
          label: t("wallpaper.videoSpeedLabel"),
          value: videoSettings.playbackRate,
          min: VIDEO_RATE_RANGE.min,
          max: VIDEO_RATE_RANGE.max,
          step: VIDEO_RATE_RANGE.step,
          format: rate,
          onChange: (value) => {
            store.setVideoPlaybackRate(value);
          }
        }),
        h(
          "div",
          { className: "dswp-row" },
          h("span", { className: "dswp-rowLabel" }, t("wallpaper.videoResolutionLabel")),
          h(Segmented, {
            value: videoSettings.maxResolution,
            options: [
              { value: 0, label: t("wallpaper.videoResolution.original") },
              ...VIDEO_RESOLUTIONS.map((value) => ({
                value,
                label: t(`wallpaper.videoResolution.${value}`)
              }))
            ],
            onChange: (value) => {
              store.setVideoQuality({ maxResolution: value });
            },
            label: t("wallpaper.videoResolutionLabel")
          })
        ),
        h(
          "div",
          { className: "dswp-row" },
          h("span", { className: "dswp-rowLabel" }, t("wallpaper.videoFpsLabel")),
          h(Segmented, {
            value: videoSettings.maxFps,
            options: [
              { value: 0, label: t("wallpaper.videoFps.original") },
              ...VIDEO_FPS_LIMITS.map((value) => ({
                value,
                label: t(`wallpaper.videoFps.${value}`)
              }))
            ],
            onChange: (value) => {
              store.setVideoQuality({ maxFps: value });
            },
            label: t("wallpaper.videoFpsLabel")
          })
        ),
        h("p", { className: "dswp-previewMeta" }, t("wallpaper.videoQualityHint")),
        activeRemoteVideo ? h("p", { className: "dswp-previewMeta" }, t("wallpaper.videoRemoteHint")) : null,
        transcodeProgress,
        videoNeedsOptimize && !videoOptimized && !optimizingActive ? h(
          "div",
          { className: "dswp-btnRow" },
          h("button", {
            type: "button",
            className: "dswp-btn dswp-btnOutline dswp-btnSmall",
            onClick: () => {
              store.optimizeActiveVideo();
            }
          }, t("wallpaper.videoOptimize"))
        ) : null,
        videoOptimized ? h("p", { className: "dswp-previewMeta" }, t("wallpaper.videoOptimized", {
          width: activeImage.optimized?.width ?? 0,
          height: activeImage.optimized?.height ?? 0
        })) : null
      ) : null;
      const wallpaperSection = h(
        "section",
        { className: "dswp-section" },
        h(
          "div",
          { className: "dswp-sectionHead" },
          h("h3", { className: "dswp-sectionHeading" }, t("wallpaper.heading")),
          h("p", { className: "dswp-sectionDesc" }, t("wallpaper.desc"))
        ),
        h(
          "div",
          { className: "dswp-row" },
          h(
            "div",
            { className: "dswp-rowText" },
            h("span", { className: "dswp-rowLabel" }, t("wallpaper.enable")),
            h("span", { className: "dswp-rowHint" }, t("wallpaper.enableHint"))
          ),
          h(Switch, {
            checked: settings.wallpaper.enabled,
            onChange: (value) => {
              store.setWallpaperEnabled(value);
            },
            label: t("wallpaper.enable")
          })
        ),
        h("input", {
          ref: fileInput,
          type: "file",
          accept: "image/*,video/*",
          multiple: true,
          className: "dswp-hidden",
          tabIndex: -1,
          "aria-hidden": true,
          onChange: pickFiles("file")
        }),
        h("input", {
          ref: folderInput,
          type: "file",
          multiple: true,
          className: "dswp-hidden",
          tabIndex: -1,
          "aria-hidden": true,
          onChange: pickFiles("folder")
        }),
        h(
          "div",
          { className: "dswp-toolbar" },
          h("button", {
            ref: addFileButtonRef,
            type: "button",
            className: "dswp-btn dswp-btnPrimary",
            disabled: busy,
            onClick: openPicker(fileInput)
          }, t("wallpaper.addFile")),
          h("button", {
            type: "button",
            className: "dswp-btn dswp-btnOutline",
            disabled: busy,
            onClick: openPicker(folderInput)
          }, t("wallpaper.addFolder")),
          h("button", {
            type: "button",
            className: "dswp-btn dswp-btnOutline",
            disabled: busy || snapshot.advancing || !canSlideshow,
            onClick: () => {
              void store.nextImage();
            }
          }, t("wallpaper.next")),
          h(ConfirmButton, {
            label: t("wallpaper.clear"),
            confirmLabel: t("wallpaper.clearConfirm"),
            disabled: busy || images.length === 0,
            className: "dswp-btnSmall dswp-btnDanger",
            title: t("wallpaper.clearHint"),
            onConfirm: () => {
              void store.clearImages();
            }
          })
        ),
        h("p", { className: "dswp-previewMeta" }, t("wallpaper.limitsHint", {
          imageMax: Math.round(MAX_FILE_BYTES / 1024 / 1024),
          videoMax: Math.round(MAX_VIDEO_BYTES / 1024 / 1024),
          max: MAX_IMAGES
        })),
        h(
          "div",
          { className: "dswp-urlRow" },
          h("input", {
            type: "url",
            className: "dswp-input",
            value: urlValue2,
            placeholder: t("wallpaper.urlPlaceholder"),
            "aria-label": t("wallpaper.urlLabel"),
            disabled: busy,
            onChange: (event) => {
              setUrlValue(event.target.value);
            },
            onKeyDown: (event) => {
              if (event.key !== "Enter") return;
              event.preventDefault();
              void addUrl();
            }
          }),
          h("button", {
            type: "button",
            className: "dswp-btn dswp-btnOutline",
            disabled: busy || urlValue2.trim() === "",
            onClick: () => {
              void addUrl();
            }
          }, t("wallpaper.addUrl"))
        ),
        progress,
        advancingStatus,
        notice === null ? null : h(
          "div",
          {
            className: "dswp-notice",
            role: notice.tone === "error" ? "alert" : "status",
            "data-tone": notice.tone === "error" ? "error" : "info"
          },
          h("span", { className: "dswp-noticeText" }, noticeText),
          h("button", {
            type: "button",
            className: "dswp-noticeClose",
            "aria-label": t("status.dismiss"),
            title: t("status.dismiss"),
            onClick: () => {
              store.dismissNotice();
            }
          }, h("span", { "aria-hidden": true }, "×"))
        ),
        library,
        videoControls,
        h(
          "div",
          { className: "dswp-row" },
          h(
            "div",
            { className: "dswp-rowText" },
            h("span", { className: "dswp-rowLabel" }, t("wallpaper.fitLabel"))
          ),
          h(Segmented, {
            value: settings.wallpaper.fit,
            options: FIT_VALUES.map((fit) => ({ value: fit, label: t(`wallpaper.fit.${fit}`) })),
            onChange: (fit) => {
              store.setFit(fit);
            },
            label: t("wallpaper.fitLabel")
          })
        ),
        h(RangeField, {
          label: t("wallpaper.brightnessLabel"),
          value: Math.round(settings.wallpaper.brightness * 100),
          min: Math.round(BRIGHTNESS_RANGE.min * 100),
          max: Math.round(BRIGHTNESS_RANGE.max * 100),
          step: Math.round(BRIGHTNESS_RANGE.step * 100),
          format: percent,
          onChange: (value) => {
            store.setBrightness(value / 100);
          }
        }),
        h(
          "div",
          { className: "dswp-subsection" },
          h("h4", { className: "dswp-subheading" }, t("wallpaper.slideshowHeading")),
          h(
            "div",
            { className: "dswp-row" },
            h(
              "div",
              { className: "dswp-rowText" },
              h("span", { className: "dswp-rowLabel" }, t("wallpaper.slideshowEnable")),
              h("span", { className: "dswp-rowHint" }, canSlideshow ? t("wallpaper.slideshowEnableHint") : t("wallpaper.slideshowNeedTwo"))
            ),
            h(Switch, {
              checked: slideshow.enabled && canSlideshow,
              disabled: !canSlideshow,
              onChange: (value) => {
                store.setSlideshow({ enabled: value });
              },
              label: t("wallpaper.slideshowEnable")
            })
          ),
          h(
            "div",
            { className: "dswp-row", "data-disabled": slideshow.enabled ? void 0 : "true" },
            h("span", { className: "dswp-rowLabel" }, t("wallpaper.intervalLabel")),
            h("select", {
              className: "dswp-select",
              value: slideshow.intervalSec,
              disabled: !slideshow.enabled || !canSlideshow,
              "aria-label": t("wallpaper.intervalLabel"),
              onChange: (event) => {
                store.setSlideshow({ intervalSec: Number(event.target.value) });
              }
            }, SLIDESHOW_INTERVALS.map((seconds) => h("option", {
              key: seconds,
              value: seconds
            }, t(`wallpaper.interval.${seconds}`))))
          ),
          h(
            "div",
            { className: "dswp-row", "data-disabled": slideshow.enabled ? void 0 : "true" },
            h("span", { className: "dswp-rowLabel" }, t("wallpaper.shuffleLabel")),
            h(Switch, {
              checked: slideshow.shuffle,
              disabled: !slideshow.enabled || !canSlideshow,
              onChange: (value) => {
                store.setSlideshow({ shuffle: value });
              },
              label: t("wallpaper.shuffleLabel")
            })
          ),
          h(RangeField, {
            label: t("wallpaper.transitionLabel"),
            value: slideshow.transitionMs,
            min: TRANSITION_RANGE.min,
            max: TRANSITION_RANGE.max,
            step: TRANSITION_RANGE.step,
            format: ms,
            onChange: (value) => {
              store.setSlideshow({ transitionMs: value });
            }
          })
        )
      );
      const effect = settings.effect;
      const effectSection = h(
        "section",
        { className: "dswp-section" },
        h(
          "div",
          { className: "dswp-sectionHead" },
          h("h3", { className: "dswp-sectionHeading" }, t("effect.heading")),
          h("p", { className: "dswp-sectionDesc" }, t("effect.desc"))
        ),
        wallpaperShown ? null : h("div", { className: "dswp-hintBox" }, t("effect.inactive")),
        h(Segmented, {
          value: effect.mode,
          options: EFFECT_MODES.map((mode) => ({ value: mode, label: t(`effect.mode.${mode}`) })),
          onChange: (mode) => {
            store.setEffectMode(mode);
          },
          label: t("effect.heading")
        }),
        h("p", { className: "dswp-sectionDesc" }, t(`effect.modeHint.${effect.mode}`)),
        h(ParamSliders, {
          t,
          effect,
          onChange: (key, value) => {
            store.setEffectParam(key, value);
          }
        }),
        effect.opacity < 0.5 ? h("p", { className: "dswp-contrast", "data-low": "true" }, t("effect.opacityLow")) : null,
        h(
          "div",
          { className: "dswp-btnRow" },
          h("button", {
            type: "button",
            className: "dswp-btn dswp-btnOutline dswp-btnSmall",
            onClick: () => {
              store.resetEffectParams();
            }
          }, t("effect.reset"))
        ),
        h("p", { className: "dswp-previewMeta" }, t("effect.advancedNote"))
      );
      const componentId = COMPONENT_IDS.includes(selectedComponent) ? selectedComponent : "sidebar";
      const componentOverride = settings.components[componentId];
      const componentName = t(`advanced.component.${componentId}`);
      const globalModeLabel = t(`effect.mode.${settings.effect.mode}`);
      const advancedSection = h(
        "section",
        { className: "dswp-section" },
        h(
          "div",
          { className: "dswp-sectionHead" },
          h("h3", { className: "dswp-sectionHeading" }, t("advanced.heading")),
          h("p", { className: "dswp-sectionDesc" }, t("advanced.desc"))
        ),
        h(
          "div",
          { className: "dswp-componentPicker" },
          COMPONENT_IDS.map((id) => h(
            "button",
            {
              key: id,
              type: "button",
              className: "dswp-componentChip",
              "aria-pressed": id === componentId,
              onClick: () => {
                setSelectedComponent(id);
              }
            },
            h("span", { className: "dswp-componentChipName" }, t(`advanced.component.${id}`)),
            h("span", { className: "dswp-componentChipState" }, settings.components[id] === void 0 ? t("advanced.inherit") : t("advanced.custom"))
          ))
        ),
        h(
          "div",
          { className: "dswp-componentPanel" },
          h(
            "div",
            { className: "dswp-sectionHead" },
            h("h4", { className: "dswp-subheading" }, componentName),
            h("p", { className: "dswp-sectionDesc" }, t(`advanced.componentDesc.${componentId}`))
          ),
          componentId === "header" || componentId === "titlebar" ? h("p", { className: "dswp-previewMeta" }, t("advanced.tip.narrow")) : null,
          h(
            "div",
            { className: "dswp-row" },
            h("span", { className: "dswp-rowLabel" }, t("advanced.overrideEnable")),
            h(Switch, {
              checked: componentOverride !== void 0,
              onChange: (value) => {
                store.setComponentEnabled(componentId, value);
              },
              label: `${componentName} · ${t("advanced.overrideEnable")}`
            })
          ),
          componentOverride === void 0 ? h("div", { className: "dswp-hintBox" }, t("advanced.inheritsGlobal", { mode: globalModeLabel })) : h(
            React6.Fragment,
            null,
            h(Segmented, {
              value: componentOverride.mode,
              options: COMPONENT_MODE_OPTIONS.map((mode) => ({
                value: mode,
                label: t(`effect.mode.${mode}`)
              })),
              onChange: (mode) => {
                store.setComponentMode(componentId, mode);
              },
              label: `${componentName} ${t("advanced.modeLabel")}`
            }),
            h("p", { className: "dswp-sectionDesc" }, t(`effect.modeHint.${componentOverride.mode}`)),
            h(ParamSliders, {
              t,
              effect: componentOverride,
              onChange: (key, value) => {
                store.setComponentParam(componentId, key, value);
              }
            }),
            componentOverride.mode !== "solid" && componentOverride.opacity < 0.5 ? h("p", { className: "dswp-contrast", "data-low": "true" }, t("effect.opacityLow")) : null,
            componentOverride.mode === "solid" ? null : h(
              "div",
              { className: "dswp-btnRow" },
              h("button", {
                type: "button",
                className: "dswp-btn dswp-btnOutline dswp-btnSmall",
                onClick: () => {
                  store.resetComponentParams(componentId);
                }
              }, t("advanced.reset"))
            )
          )
        )
      );
      const sections = {
        theme: themeSection,
        wallpaper: wallpaperSection,
        effect: effectSection,
        advanced: advancedSection
      };
      const moveTab = (event) => {
        const index = UI_TABS.indexOf(activeTab);
        let next = -1;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % UI_TABS.length;
        else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + UI_TABS.length) % UI_TABS.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = UI_TABS.length - 1;
        if (next < 0) return;
        event.preventDefault();
        const nextTab = UI_TABS[next];
        store.setTab(nextTab);
        tabRefs.current.get(nextTab)?.focus();
      };
      const tabNav = h(
        "div",
        { className: "dswp-tabs", role: "tablist", "aria-label": t("nav.label") },
        UI_TABS.map((id) => h("button", {
          key: id,
          ref: (node) => {
            if (node) tabRefs.current.set(id, node);
            else tabRefs.current.delete(id);
          },
          id: `dswp-tab-${id}`,
          type: "button",
          role: "tab",
          className: "dswp-tab",
          "aria-selected": id === activeTab,
          "aria-controls": id === activeTab ? `dswp-tabpanel-${id}` : void 0,
          tabIndex: id === activeTab ? 0 : -1,
          onClick: () => {
            store.setTab(id);
          },
          onKeyDown: moveTab
        }, t(`nav.${id}`)))
      );
      return h(
        "div",
        { className: "dswp-page" },
        h(
          "div",
          { className: "dswp-sectionHead" },
          h("h2", { className: "dswp-pageTitle" }, t("section.title")),
          h("p", { className: "dswp-pageIntro" }, t("page.intro"))
        ),
        previewCard,
        tabNav,
        h("div", {
          className: "dswp-tabPanel",
          role: "tabpanel",
          id: `dswp-tabpanel-${activeTab}`,
          "aria-labelledby": `dswp-tab-${activeTab}`,
          tabIndex: -1
        }, sections[activeTab]),
        h(
          "footer",
          { className: "dswp-footer" },
          h("p", { className: "dswp-footerNote" }, t("page.footerNote")),
          h(
            "div",
            { className: "dswp-btnRow" },
            h(ConfirmButton, {
              label: t("page.resetAppearance"),
              confirmLabel: t("page.resetAppearanceConfirm"),
              className: "dswp-btnOutline dswp-btnSmall",
              onConfirm: () => {
                store.resetAppearance();
              }
            }),
            h("span", { className: "dswp-muted dswp-small" }, t("page.resetAppearanceHint"))
          )
        )
      );
    }

    // src/client/index.js
    var inject = ["slots", "theme", "locale"];
    function apply(ctx) {
      const store = new WallpaperStore();
      store.setScheme(ctx.theme.getTheme().active.colorScheme);
      ctx.effect(() => () => {
        store.dispose();
      }, "dsh-wallpaper: store");
      ctx.effect(() => {
        const disposers = [
          ctx.locale.register(NS, "zh", zh),
          ctx.locale.register(NS, "en", en)
        ];
        return () => {
          for (const dispose of disposers) {
            try {
              dispose();
            } catch {
            }
          }
        };
      }, "dsh-wallpaper: dictionaries");
      ctx.effect(() => {
        const off = ctx.on("theme/change", (snapshot) => {
          store.setScheme(snapshot.active.colorScheme);
        });
        return () => {
          off();
        };
      }, "dsh-wallpaper: follow official light/dark");
      ctx.effect(() => {
        const owner = typeof window !== "undefined" ? window : globalThis;
        const scheduleFrame = typeof owner.requestAnimationFrame === "function" ? (callback) => owner.requestAnimationFrame(callback) : (callback) => setTimeout(callback, 0);
        const cancelFrame = typeof owner.cancelAnimationFrame === "function" ? (handle) => owner.cancelAnimationFrame(handle) : (handle) => clearTimeout(handle);
        let scheduled = null;
        let lastJson = null;
        let lastActive = null;
        let lastDisposer = null;
        const applyNow = () => {
          const snapshot = store.getSnapshot();
          lastActive = snapshot.wallpaperActive === true;
          const tokens = buildThemeOverrides(snapshot);
          const json = JSON.stringify(tokens);
          if (json === lastJson) return;
          lastJson = json;
          try {
            lastDisposer = ctx.theme.overrideTokens(THEME_LAYER_SOURCE, tokens);
          } catch (error) {
            console.error("[dsh-wallpaper] could not apply theme tokens", error);
          }
        };
        const schedule = () => {
          const active = store.getSnapshot().wallpaperActive === true;
          if (active !== lastActive) {
            if (scheduled !== null) {
              cancelFrame(scheduled);
              scheduled = null;
            }
            applyNow();
            return;
          }
          if (scheduled !== null) return;
          scheduled = scheduleFrame(() => {
            scheduled = null;
            applyNow();
          });
        };
        applyNow();
        const off = store.subscribe(schedule);
        return () => {
          off();
          if (scheduled !== null) cancelFrame(scheduled);
          if (lastDisposer !== null) {
            try {
              lastDisposer();
            } catch (error) {
              console.error("[dsh-wallpaper] could not remove theme tokens", error);
            }
          }
        };
      }, "dsh-wallpaper: palette and glass token layer");
      ctx.slots.inject("shell.overlay", () => ctx.slots.register({
        name: "shell.overlay",
        id: "dsh-wallpaper-host",
        order: -100,
        locale: NS
      }, (props) => React7.createElement(WallpaperHost, { ...props, store })));
      const t = ctx.locale.bind(NS);
      ctx.slots.inject("settings.section", () => ctx.slots.register({
        name: "settings.section",
        id: "dsh-wallpaper",
        order: 8,
        label: () => t("section.title"),
        locale: NS
      }, (props) => React7.createElement(WallpaperPage, { ...props, store })));
      ctx.slots.inject("settings.section.icon", () => ctx.slots.register({
        name: "settings.section.icon",
        id: "dsh-wallpaper",
        order: 8
      }, (props) => React7.createElement(WallpaperIcon, { size: props?.size ?? 16 })));
    }

    return module.exports;
  },
});
