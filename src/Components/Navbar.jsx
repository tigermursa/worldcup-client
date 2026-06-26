"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  {
    title: "Home",
    path: "/",
  },
  {
    title: "Teams",
    path: "/teams",
  },
  {
    title: "Groups",
    path: "/groups",
  },
  {
    title: "Fixtures",
    path: "/fixtures",
  },
  {
    title: "Standings",
    path: "/standings",
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-zinc-950 border-b border-zinc-800">
      <div className="mx-auto max-w-7xl flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500 text-black font-bold">
            ⚽
          </div>

          <h1 className="text-xl font-bold text-white">
            FIFA <span className="text-green-400">WC26</span>
          </h1>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                href={item.path}
                className="text-gray-300 transition hover:text-green-400"
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Button */}
        <button onClick={() => setOpen(!open)} className="text-white md:hidden">
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden border-t border-zinc-800 bg-zinc-950">
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  href={item.path}
                  onClick={() => setOpen(false)}
                  className="block px-6 py-4 text-gray-300 hover:bg-zinc-900 hover:text-green-400"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
