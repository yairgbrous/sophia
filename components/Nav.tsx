"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Map, Layers, Feather } from "lucide-react";

const links = [
  { href: "/learn",      label: "Learn",      icon: BookOpen },
  { href: "/curriculum", label: "Curriculum",  icon: Map    },
  { href: "/topics",     label: "Topics",      icon: Layers  },
];

export default function Nav() {
  const path = usePathname();
  return (
    <nav
      className="sticky top-0 z-50 flex items-center justify-between px-6 py-4"
      style={{
        background: "rgba(13,17,23,0.85)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(201,168,76,0.1)",
      }}
    >
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 group">
        <Feather
          size={20}
          className="transition-transform group-hover:rotate-12"
          style={{ color: "var(--gold)" }}
        />
        <span
          className="text-xl font-semibold tracking-tight"
          style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--cream)" }}
        >
          Sophia
        </span>
      </Link>

      {/* Links */}
      <div className="flex items-center gap-1">
        {links.map(({ href, label, icon: Icon }) => {
          const active = path.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all"
              style={{
                color: active ? "var(--gold)" : "var(--text-secondary)",
                background: active ? "rgba(201,168,76,0.08)" : "transparent",
              }}
            >
              <Icon size={15} />
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
