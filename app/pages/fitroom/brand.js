// 小屋沙盘的图标：一间切开的等轴测小屋，地板上放着一件家具。
// 同一份图形也在 docs/site/icon.svg（官网）和 demo/index.html 里，改动时三处一起改。
export const BRAND_ICON_URI =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23f97316'/%3E%3Cg fill='none' stroke='%232a1405' stroke-width='2.3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M16 5.2 6.6 10.6v10.6L16 26.8l9.4-5.6V10.6z'/%3E%3Cpath d='M16 5.2v10.6M6.6 21.2 16 15.8l9.4 5.4'/%3E%3C/g%3E%3Cpath d='M16 18.7 20.1 21.1 16 23.5 11.9 21.1z' fill='%232a1405'/%3E%3C/svg%3E";

// Elpis 的页面模板不带本项目的图标，这里在页面启动时补上
if (typeof document !== 'undefined') {
  let icon = document.querySelector('link[rel~="icon"]');
  if (!icon) {
    icon = document.createElement('link');
    icon.rel = 'icon';
    document.head.appendChild(icon);
  }
  icon.type = 'image/svg+xml';
  icon.href = BRAND_ICON_URI;
}
