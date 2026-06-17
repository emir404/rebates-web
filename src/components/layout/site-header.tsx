"use client";

import { useState } from "react";
import { MenuIcon, XIcon } from "lucide-react";

import { Logo } from "@/components/layout/logo";
import { BrandButton } from "@/components/ui/brand-button";
import { siteConfig } from "@/config/site";

/**
 * Top navigation for the hero card (Figma 36:404).
 * ≥1440px: logo · absolutely-centered nav · Login + Start earning.
 * <1440px: logo · hamburger that toggles a stacked menu.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-30 flex h-[72px] w-full items-center justify-between px-6 sm:px-10 lg:px-16 xl:px-20">
      <Logo />

      {/* Centered nav — laptop & up */}
      <nav className="absolute left-1/2 hidden -translate-x-1/2 items-start gap-8 text-sm font-medium text-ink/80 lg:flex">
        {siteConfig.nav.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="leading-none transition-colors hover:text-ink"
          >
            {item.title}
          </a>
        ))}
      </nav>

      {/* Login + CTA — laptop & up */}
      <div className="hidden items-center gap-3 lg:flex">
        <BrandButton variant="ghost" href="#">
          Login
        </BrandButton>
        <BrandButton variant="primary" href="#" shortcut="S">
          Start earning
        </BrandButton>
      </div>

      {/* Hamburger — phone / tablet */}
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="grid size-10 place-items-center rounded-full text-ink transition-colors hover:bg-ink/5 lg:hidden"
      >
        {open ? <XIcon className="size-5" /> : <MenuIcon className="size-5" />}
      </button>

      {/* Stacked menu — mobile / tablet */}
      {open ? (
        <div className="absolute inset-x-4 top-[68px] z-40 flex flex-col gap-1 rounded-2xl border border-border bg-paper p-3 shadow-[0px_12px_32px_-8px_rgba(16,20,38,0.18)] lg:hidden">
          {siteConfig.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink/80 transition-colors hover:bg-surface hover:text-ink"
            >
              {item.title}
            </a>
          ))}
          <div className="mt-2 flex flex-col gap-2">
            <BrandButton variant="secondary" href="#" className="w-full">
              Login
            </BrandButton>
            <BrandButton variant="primary" href="#" shortcut="S" className="w-full">
              Start earning
            </BrandButton>
          </div>
        </div>
      ) : null}
    </header>
  );
}
