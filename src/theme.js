export const DEFAULT_THEME_COLOR = '#b7a771';
export const THEME_STORAGE_KEY = 'cm_theme_color';

function mix(hex, target, amount) {
  const value = hex.replace('#', '');
  if (!/^[0-9a-f]{6}$/i.test(value)) return target;
  const channels = [0, 2, 4].map((index) => parseInt(value.slice(index, index + 2), 16));
  const mixed = channels.map((channel, index) => {
    const base = target === 'white' ? 255 : 30;
    return Math.round(channel + (base - channel) * amount);
  });
  return `#${mixed.map((channel) => channel.toString(16).padStart(2, '0')).join('')}`;
}

export function applyTheme(color) {
  const value = /^#[0-9a-f]{6}$/i.test(color) ? color : DEFAULT_THEME_COLOR;
  const root = document.documentElement;
  root.style.setProperty('--gold', value);
  root.style.setProperty('--gold-dark', mix(value, 'dark', 0.32));
  root.style.setProperty('--gold-light', mix(value, 'white', 0.68));
  return value;
}

export function getThemeColor() {
  try {
    return applyTheme(localStorage.getItem(THEME_STORAGE_KEY) || DEFAULT_THEME_COLOR);
  } catch {
    return applyTheme(DEFAULT_THEME_COLOR);
  }
}

export function saveThemeColor(color) {
  const value = applyTheme(color);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, value);
  } catch {
    /* Theme can still be changed for the current session. */
  }
  return value;
}

export function initTheme() {
  getThemeColor();
}
