// src/components/Navbar.jsx
import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-40 backdrop-blur-md bg-white/30 dark:bg-gray-800/30 border-b border-white/10 dark:border-gray-700/20 shadow-sm flex items-center justify-between px-6 py-4">
      <Link
        to="/"
        className="text-2xl font-bold text-green-600 dark:text-green-400 drop-shadow-[0_0_6px_rgba(0,255,150,0.4)]"
      >
        🍳 Interactive Recipes
      </Link>

      <div className="flex items-center gap-4">
        <Link
          to="/favorites"
          className="text-green-500 hover:text-green-400 font-medium transition"
        >
          ⭐ Favoris
        </Link>
        <ThemeToggle />
      </div>
    </nav>
  );
}
