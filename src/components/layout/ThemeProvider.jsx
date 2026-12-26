import { useEffect } from "react";
import useThemeStore from "../../stores/themeStore";

/**
 * ThemeProvider component.
 * Applies the selected theme to the HTML document.
 */
function ThemeProvider({ children }) {
  const theme = useThemeStore((state) => state.theme);

  // Update the document theme whenever the preference changes
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return children;
}

export default ThemeProvider;
