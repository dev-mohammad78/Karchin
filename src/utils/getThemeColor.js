/**
 * Gets a CSS variable value from the active document theme.
 */
function getThemeColor(variable) {
  return getComputedStyle(document.documentElement)
    .getPropertyValue(variable)
    .trim();
}

export default getThemeColor;
