"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Instagram, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import Logo from "./Logo";
import { business, contactLinks, fullAddress, navLinks } from "@/lib/business";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu after navigating.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <div className="hidden border-b border-white/10 bg-ink text-white md:block">
        <div className="container-page flex h-10 items-center justify-between gap-6 text-xs">
          <a
            href={contactLinks.maps}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-white/70 transition-colors duration-200 hover:text-white"
          >
            <MapPin size={14} aria-hidden="true" />
            {fullAddress}
          </a>
          <div className="flex items-center gap-6">
            <a
              href={contactLinks.email}
              className="inline-flex items-center gap-2 text-white/70 transition-colors duration-200 hover:text-white"
            >
              <Mail size={14} aria-hidden="true" />
              {business.email}
            </a>
            <a
              href={contactLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white/70 transition-colors duration-200 hover:text-white"
            >
              <Instagram size={14} aria-hidden="true" />
              {business.instagramHandle}
            </a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-ink text-white" data-testid="site-header">
        <div className="container-page flex h-[72px] items-center justify-between gap-4">
          <Link href="/" aria-label={`${business.name} — home`} className="shrink-0" data-testid="header-logo">
            <Logo onDark />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative inline-flex min-h-[44px] items-center px-3 text-sm font-medium transition-colors duration-200 after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:rounded-full after:transition-colors after:duration-200 ${
                        active ? "text-white after:bg-brand" : "text-white/70 after:bg-transparent hover:text-white"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a href={contactLinks.phone} className="btn-primary hidden sm:inline-flex" data-testid="header-call">
              <Phone size={16} aria-hidden="true" />
              {business.phone}
            </a>
            <a
              href={contactLinks.phone}
              aria-label={`Call ${business.phone}`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-600 text-white transition-colors duration-200 hover:bg-brand-700 sm:hidden"
              data-testid="header-call-mobile"
            >
              <Phone size={18} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors duration-200 hover:bg-white/10 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
              data-testid="menu-toggle"
            >
              {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>

        <nav
          id="mobile-nav"
          aria-label="Mobile"
          hidden={!open}
          className="border-t border-white/10 bg-ink lg:hidden"
          data-testid="mobile-nav"
        >
          <div className="container-page py-3">
            <ul>
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={`flex min-h-[48px] items-center rounded-lg px-3 text-base font-medium transition-colors duration-200 ${
                        active ? "bg-white/10 text-white" : "text-white/80 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-3 grid gap-2 border-t border-white/10 pt-4 pb-2 sm:grid-cols-2">
              <a href={contactLinks.phone} className="btn-primary">
                <Phone size={16} aria-hidden="true" />
                Call {business.phone}
              </a>
              <a href={contactLinks.email} className="btn-outline-light">
                <Mail size={16} aria-hidden="true" />
                Email us
              </a>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
