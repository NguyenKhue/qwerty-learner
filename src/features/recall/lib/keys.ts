/** How long a new screen ignores Enter, so a doubled press does not skip what it shows. */
export const ENTER_GUARD_MS = 300

/**
 * Whether an Enter key press should act: not a held key, not the press that commits an IME composition
 * (Vietnamese Telex and the like), and not sooner than ENTER_GUARD_MS after the screen appeared at `shownAt`.
 */
export function enterAccepted(e: { repeat: boolean; isComposing?: boolean; keyCode?: number }, shownAt: number, now: number): boolean {
  if (e.repeat || e.isComposing || e.keyCode === 229) return false
  return now - shownAt >= ENTER_GUARD_MS
}
