export const THEME_PRIMARY = '#3b82f6';
export const THEME_ACCENT = '#8b5cf6';
export const THEME_PRIMARY_DARK = '#60a5fa';
export const THEME_ACCENT_DARK = '#a78bfa';

export function getThemeIconColor(isDark: boolean) {
  return isDark ? THEME_PRIMARY_DARK : THEME_PRIMARY;
}
