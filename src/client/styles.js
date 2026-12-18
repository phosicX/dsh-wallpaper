/**
 * Scoped-by-prefix page styles and the global wallpaper layer rules.
 *
 * APP_CSS only uses the host's public --dsw-* tokens (apart from the preview
 * artwork and palette swatches, which carry their own preview colours inline).
 * GLASS_CSS is installed only while a wallpaper is actually visible.
 */

export const APP_CSS = `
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
`

/**
 * Global rules active only while the wallpaper and its glass layer are shown.
 * Selectors intentionally rely on the slot anchors and data attributes the
 * installed DSH 0.3.0-rc.3 client renders, never on compiled CSS-module class
 * names.
 */
export const GLASS_CSS = `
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
`
