import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const ThemeContext = createContext();

const STORAGE_KEY = "theme-preference";

export const ThemeProvider = ({ children }) => {
  const [preference, setPreference] = useState(() => {
    if (typeof window === "undefined") {
      return "system";
    }

    return (
      localStorage.getItem(STORAGE_KEY) ||
      "system"
    );
  });

  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") {
      return "light";
    }

    const saved =
      localStorage.getItem(STORAGE_KEY);

    if (saved === "light") {
      return "light";
    }

    if (saved === "dark") {
      return "dark";
    }

    // Default System Theme = Light
    return "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      theme
    );
  }, [theme]);

  const changeTheme = (newPreference) => {
    setPreference(newPreference);

    if (newPreference === "system") {
      localStorage.removeItem(STORAGE_KEY);

      // System always light
      setTheme("light");
      return;
    }

    localStorage.setItem(
      STORAGE_KEY,
      newPreference
    );

    setTheme(newPreference);
  };

  const value = useMemo(
    () => ({
      theme,
      preference,
      changeTheme,
    }),
    [theme, preference]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  return useContext(ThemeContext);
};