/**
 * The Kreme Cakery (TKC) — Theme Re-export and Utility Layer
 * Provides convenient app-wide imports for design tokens, typography, surfaces, and helper utilities.
 */

import { tkcTheme, THEME_BUTTONS } from '@/data/theme';

export * from '@/data/theme';
export { tkcTheme, tkcTheme as default };

/**
 * Combines CSS class names while safely filtering out falsy values.
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

/**
 * Returns a typed theme button preset by variant.
 */
export function getThemeButton(variant: keyof typeof THEME_BUTTONS) {
  return THEME_BUTTONS[variant];
}
