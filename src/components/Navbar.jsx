import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { navLinks } from "../data";

export default function Navbar({ isDark, onToggleDark }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4">
        <a
          href="#home"
          className="text-lg font-semibold text-zinc-900 dark:text-zinc-100"
        >
        Javohir.dev
        </a>
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="text-sm text-zinc-600 transition hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-100"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={onToggleDark}
            className="rounded-full border border-zinc-200 p-2 text-zinc-700 transition hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-zinc-500"
            aria-label="Rang rejimini almashtirish"
            type="button"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </nav>
        <button
          onClick={() => setOpen((prev) => !prev)}
          className="rounded-full border border-zinc-200 p-2 text-zinc-700 dark:border-zinc-700 dark:text-zinc-200 md:hidden"
          aria-label="Menyuni ochish"
          type="button"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 pb-6">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="text-base text-zinc-700 dark:text-zinc-200"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={onToggleDark}
              className="inline-flex items-center gap-2 self-start rounded-full border border-zinc-200 px-4 py-2 text-sm text-zinc-700 dark:border-zinc-700 dark:text-zinc-200"
              type="button"
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
              {isDark ? "Yorug‘ rejim" : "Qorong‘i rejim"}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
