"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/siteData";
import { TreeLogo } from "./Icons";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur-sm">
      <div className="max-w-[1160px] mx-auto px-5 md:px-8 flex items-center justify-between min-h-[82px]">
        <a href="#inicio" className="flex items-center gap-2.5 whitespace-nowrap">
          <TreeLogo className="w-11 h-11 text-gold" />
          <span>
            <strong className="font-serif text-[1.55rem] font-normal tracking-[0.09em] text-[#806733] leading-none block">
              {SITE_CONFIG.brandName}
            </strong>
            <small className="block text-[0.56rem] tracking-[0.12em] text-muted mt-1.5 uppercase">
              {SITE_CONFIG.author}
            </small>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Menú principal" className="hidden lg:flex items-center gap-5 text-[0.82rem] text-[#665e4d]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-gold hover:underline transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Abrir menú"
          className="lg:hidden p-2 text-ink hover:text-gold"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <nav className="lg:hidden border-t border-line bg-paper px-6 py-4 flex flex-col gap-3 text-sm text-[#665e4d]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-1.5 hover:text-gold border-b border-line/40 last:border-none"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
