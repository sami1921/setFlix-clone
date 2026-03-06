import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
export default function Navbar() {
  const [showMenu, setShowMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowMenu(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setShowMenu(false);
    }
  };
  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-colors duration-300 ${
        scrolled ? "bg-black" : "bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between navBar">
        <h1 className="text-red-600 text-3xl font-bold tracking-wider popular">
          SETFLIX
        </h1>
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="text-gray-300 px-3 py-1 font-medium hover:text-white text-sm transition "
          >
            Home
          </Link>
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setShowMenu((p) => !p)}
              className="flex items-center gap-1 text-sm font-medium text-gray-200 hover:text-white transition"
            >
              Browse
              <span
                className={`text-xs transition-transform ${
                  showMenu ? "rotate-180" : ""
                }`}
              >
                ▼
              </span>
            </button>

            <div
              className={`absolute right-0 mt-3 w-48 rounded-md bg-zinc-900 shadow-xl overflow-hidden
            transition-all duration-200 origin-top
            ${
              showMenu
                ? "scale-100 opacity-100"
                : "scale-95 opacity-0 pointer-events-none"
            }`}
            >
              <DropdownItem
                label="🔥 Popular"
                onClick={() => scrollTo("popular")}
              />
              <DropdownItem
                label="⭐ Top Rated"
                onClick={() => scrollTo("top-rated")}
              />
              <DropdownItem
                label="🎬 Upcoming"
                onClick={() => scrollTo("upcoming")}
              />
              <DropdownItem
                label="▶ Now Playing"
                onClick={() => scrollTo("now-playing")}
              />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
function DropdownItem({ label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-zinc-800 hover:text-white transition"
    >
      {label}
    </button>
  );
}
