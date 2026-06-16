import { useTheme } from "../context/ThemeContext";

const ThemeSwitcher = () => {
  const {
    theme,
    preference,
    changeTheme,
  } = useTheme();

  return (
    <div>
      <div className="theme-switcher">
        <button
          className={
            preference === "light"
              ? "active"
              : ""
          }
          onClick={() =>
            changeTheme("light")
          }
        >
          Light
        </button>

        <button
          className={
            preference === "dark"
              ? "active"
              : ""
          }
          onClick={() =>
            changeTheme("dark")
          }
        >
          Dark
        </button>

        <button
          className={
            preference === "system"
              ? "active"
              : ""
          }
          onClick={() =>
            changeTheme("system")
          }
        >
          System
        </button>

        <button
          onClick={() =>
            changeTheme("system")
          }
        >
          Reset to System
        </button>
      </div>

      <p className="active-theme">
        Active appearance:
        <strong> {theme} {preference === "system" &&
          " (following OS)"}</strong>
      </p>
    </div>
  );
};

export default ThemeSwitcher;