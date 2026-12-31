"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { navigation, profile } from "@/data/profile";

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-ink text-plaster">
      <div className="shell flex h-16 items-center justify-between gap-6">
        <Link href="/" className="title whitespace-nowrap text-lg" onClick={() => setOpen(false)}>
          {profile.name}
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 text-[0.95rem] lg:flex">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="text-ash transition-colors hover:text-plaster">
              {item.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="rounded-[3px] bg-plaster px-4 py-2 font-medium text-graphite transition-colors hover:bg-white"
          >
            Contact
          </Link>
        </nav>
        <button
          ref={toggle}
          type="button"
          className="-mr-3 grid size-12 place-items-center lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="h-[calc(100svh-4rem)] overflow-y-auto border-t border-line bg-ink lg:hidden"
      >
        <ul className="shell py-6">
          {[...navigation, { label: "Contact", href: "/#contact" }].map((item) => (
            <li key={item.href} className="border-b border-line">
              <Link href={item.href} onClick={() => setOpen(false)} className="title block py-5 text-3xl">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
