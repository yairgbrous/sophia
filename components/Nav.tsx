"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Map, Layers, Feather, Sun, Moon } from "lucide-react";
import { useApp } from "@/lib/i18n";

export default function Nav() {
  const path = usePathname();
  const { t, theme, toggleTheme, locale, setLocale } = useApp();

  const links = [
    { href: "/learn",      label: t.nav.learn,      icon: BookOpen },
    { href: "/curriculum", label: t.nav.curriculum,  icon: Map      },
    { href: "/topics",     label: t.nav.topics,      icon: Layers   },
  ];

  return (
    <nav className="nav-glass sticky top-0 z-50 flex items-center justify-between px-5 py-3.5">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 group flex-shrink-0">
        <Feather
          size={18}
          className="transition-transform duration-300 group-hover:rotate-12"
          style={{ color: "var(--gold)" }}
        />
        <span
          className="text-xl font-semibold tracking-tight"
          style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--cream)" }}
        >
          {t.nav.siteName}
        </span>
      </Link>

      {/* Centre nav links */}
      <div className="flex items-center gap-0.5">
        {links.map(({ href, label, icon: Icon }) => {
          const active = path.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all"
              style={{
                color: active ? "var(--gold)" : "var(--text-secondary)",
                background: active ? "var(--gold-faint)" : "transparent",
              }}
            >
              <Icon size={14} />
              <span className="hidden sm:inline">{label}</span>
            </Link>
          );
        })}
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-1 flex-shrink-0">
        {/* Language toggle */}
        <div
          className="inline-flex items-center rounded-full p-0.5 gap-0.5"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid var(--border-color)",
          }}
        >
          {(["en", "he"] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLocale(l)}
              className="px-3 py-1 rounded-full text-xs font-semibold transition-all"
              style={{
                background: locale === l ? "var(--gold-faint)" : "transparent",
                color: locale === l ? "var(--gold)" : "var(--text-muted)",
                border: locale === l ? "1px solid var(--border-hover)" : "1px solid transparent",
                fontFamily: l === "he" ? "'Frank Ruhl Libre', serif" : "inherit",
              }}
            >
              {l === "en" ? "EN" : "עב"}
            </button>
          ))}
        </div>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="w-8 h-8 rounded-full flex items-center justify-center transition-all"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid var(--border-color)",
            color: "var(--text-secondary)",
          }}
          aria-label="Toggle theme"
        >
          {theme === "dark"
            ? <Sun size={15} />
            : <Moon size={15} />
          }
        </button>
      </div>
    </nav>
  );
}
