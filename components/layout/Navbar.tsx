"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { IndomoLogoHorizontal } from "@/components/icons/IndomoLogos";
import { PhoneOutlineIcon } from "@/components/icons/IndomoIcons";
import { RollingTextButton } from "@/components/ui/RollingTextButton";
import { NAV_ITEMS } from "@/data/site";
import { cn } from "@/lib/utils";

export interface NavbarProps {
  /**
   * "transparent": overlays the dark video hero on Home, transitioning to a dark
   *                translucent surface on scroll for legibility.
   * "solid":       white header bar used on /nosotros and /not-found.
   */
  variant?: "transparent" | "solid";
}

export function Navbar({ variant = "transparent" }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isSolidWhite = variant === "solid";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        isSolidWhite
          ? "border-b border-black/5 bg-surface-white text-ink-primary"
          : scrolled
            ? "bg-surface-black/85 text-ink-inverse backdrop-blur-md"
            : "indomo-overlay-nav text-ink-inverse",
      )}
    >
      <nav
        aria-label="Navegación principal"
        className="indomo-container flex h-20 items-center justify-between gap-6 lg:h-[118px]"
      >
        <Link
          href="/"
          className="indomo-focus-ring inline-flex shrink-0 items-center rounded-sm"
          aria-label="INDOMO — Ir al inicio"
        >
          <IndomoLogoHorizontal tone={isSolidWhite ? "dark" : "light"} />
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.label}>
              {item.href ? (
                <Link
                  href={item.href}
                  className={cn(
                    "indomo-focus-ring rounded-sm text-base font-medium transition-opacity duration-150 hover:opacity-75",
                    isSolidWhite ? "text-ink-primary" : "text-ink-inverse",
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-disabled="true"
                  title="Ruta pendiente de validación"
                  className={cn(
                    "cursor-default text-base font-medium opacity-75",
                    isSolidWhite ? "text-ink-primary" : "text-ink-inverse",
                  )}
                >
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ul>

        {/* Desktop CTA + Mobile menu toggle */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <RollingTextButton
              label="Contáctanos"
              variant="light"
              href={null}
              icon={<PhoneOutlineIcon className="h-5 w-5" />}
              className={
                isSolidWhite
                  ? "border border-black/10 hover:bg-black/[0.03]"
                  : undefined
              }
            />
          </div>

          <button
            type="button"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            aria-controls="indomo-mobile-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={cn(
              "indomo-focus-ring inline-flex h-11 w-11 items-center justify-center rounded-lg border lg:hidden",
              isSolidWhite
                ? "border-black/15 text-ink-primary"
                : "border-white/25 text-ink-inverse",
            )}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {menuOpen ? (
                <>
                  <path d="M6 6L18 18" />
                  <path d="M18 6L6 18" />
                </>
              ) : (
                <>
                  <path d="M4 7H20" />
                  <path d="M4 12H20" />
                  <path d="M4 17H20" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {menuOpen ? (
        <div
          id="indomo-mobile-menu"
          className={cn(
            "border-t px-5 py-6 lg:hidden",
            isSolidWhite
              ? "border-black/10 bg-surface-white text-ink-primary"
              : "border-white/15 bg-surface-black/95 text-ink-inverse backdrop-blur-md",
          )}
        >
          <ul className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                {item.href ? (
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="indomo-focus-ring block rounded-sm py-1 text-lg font-medium"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-disabled="true"
                    className="block cursor-default py-1 text-lg font-medium opacity-70"
                  >
                    {item.label}
                  </span>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <RollingTextButton
              label="Contáctanos"
              variant="light"
              href={null}
              icon={<PhoneOutlineIcon className="h-5 w-5" />}
              className={
                isSolidWhite
                  ? "w-full border border-black/10 hover:bg-black/[0.03]"
                  : "w-full"
              }
            />
          </div>
        </div>
      ) : null}
    </header>
  );
}
