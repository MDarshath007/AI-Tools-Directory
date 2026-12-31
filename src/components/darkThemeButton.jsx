
import { useTheme } from "next-themes";

export default function DarkModeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="p-2 rounded-lg bg-gray-800 duration-200 transition-colors"
    >
      {theme === "dark" ? (
        <i className="fa-regular fa-sun w-7 text-sky-500"></i>
      ) : (
        <i className="fa-regular fa-moon w-7 text-sky-500"></i>
      )}
    </button>
  );
}
