import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";

const ThemeContext = createContext();

const allThemes = ["light", "dark", "premium", "dim"];

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme || "light";
  });

  // Apply theme to <html> and save
  useEffect(() => {
    const doc = document.documentElement;
    doc.classList.remove(...allThemes);
    doc.classList.add(theme);

    localStorage.setItem("theme", theme);
  }, [theme]);

  const changeTheme = useCallback((newTheme) => {
    if (allThemes.includes(newTheme)) setTheme(newTheme);
  }, []);

  const cycleTheme = useCallback(() => {
    const nextIndex = (allThemes.indexOf(theme) + 1) % allThemes.length;
    setTheme(allThemes[nextIndex]);
  }, [theme]);

  console.log(allThemes);

  return (
    <ThemeContext.Provider
      value={{ theme, changeTheme, cycleTheme, allThemes }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
