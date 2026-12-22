"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { mainNav, site } from "@/config/site";
import { cn, telLink, whatsappUrl } from "@/lib/utils";
import { buttonClass } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { TempoIcon } from "@/components/ui/motifs";

export function Logo({ light = true }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label={`${site.name} — home`}>
      <Image
        src="/images/logo.png"
        alt=""
        width={128}
        height={128}
        priority
        className={cn(
          "shrink-0 drop-shadow-[0_3px_6px_rgba(79,20,20,0.35)] transition duration-300 group-hover:rotate-[-6deg] group-hover:scale-105",
          light ? "h-20 w-20" : "h-14 w-14 md:h-16 md:w-16",
        )}
      />
      <span className="leading-none">
        <span className={cn("block font-display text-[22px] md:text-2xl", light ? "text-white" : "text-kumkum")}>Jagannath</span>
        <span className={cn("mt-1 block font-hand text-sm", light ? "text-haldi" : "text-haldi-text")}>Tours &amp; Travels<span className="hidden sm:inline"> · Dwarka</span></span>
      </span>
    </Link>
  );
}

/** `phone` and `whatsapp` come from the business settings (src/config/site.ts). */
export function Header({ phone, whatsapp }: { phone: string; whatsapp: string }) {
  const telHref = telLink(phone);
  const pathname = usePathname();
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === pathname; // closes itself when the route changes
  const setOpen = (v: boolean | ((o: boolean) => boolean)) =>
    setOpenFor(typeof v === "function" ? (v(open) ? pathname : null) : v ? pathname : null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const wa = whatsappUrl(whatsapp, `Hello ${site.name}, I would like to enquire about a trip.`);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur transition-shadow duration-300",
        scrolled && "shadow-[0_10px_24px_-14px_rgba(79,20,20,0.45)]",
      )}
    >
      {/* the toran hangs from the bottom edge of the header */}
      <div className={cn("toran toran-sway pointer-events-none absolute inset-x-0 top-full transition-opacity", scrolled && "opacity-0")} aria-hidden="true" />
      {/* scroll progress: a tempo drives from left to right along the bottom of the header */}
      <div className="road-progress pointer-events-none absolute inset-x-0 bottom-0 h-4" aria-hidden="true">
        <TempoIcon className="tempo absolute bottom-0.5" />
      </div>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-haldi focus:px-4 focus:py-2 focus:text-kumkum">
        Skip to content
      </a>
      <div className="container-page flex h-[72px] items-center justify-between gap-4">
        <Logo light={false} />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) =>
              item.children ? (
                <li key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    className={cn(
                      "flex h-11 items-center gap-1 rounded px-3 text-sm font-medium text-ink transition hover:text-kumkum",
                      isActive(item.href) && "text-kumkum",
                    )}
                    aria-haspopup="true"
                  >
                    {item.label}
                    <ChevronDown className="h-4 w-4 transition group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden="true" />
                  </Link>
                  <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="w-64 overflow-hidden rounded-[12px] border border-line bg-white py-2 shadow-[var(--shadow-lift)]">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            className={cn(
                              "block border-l-2 border-transparent px-4 py-2.5 text-sm text-ink transition hover:border-haldi hover:bg-chandan hover:text-kumkum",
                              pathname === c.href && "border-haldi bg-chandan font-semibold text-kumkum",
                            )}
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "relative flex h-11 items-center rounded px-3 text-sm font-medium text-ink transition hover:text-kumkum",
                      isActive(item.href) && "font-semibold text-kumkum after:absolute after:inset-x-3 after:bottom-1 after:h-[3px] after:rounded-full after:bg-haldi",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={telHref} className={buttonClass("outline-kumkum", "sm", "hidden xl:inline-flex")}>
            <Phone className="h-4 w-4" aria-hidden="true" /> Call Now
          </a>
          <a href={wa} target="_blank" rel="noopener noreferrer" className={buttonClass("whatsapp", "sm", "hidden lg:inline-flex")}>
            <WhatsAppIcon className="h-4 w-4" /> WhatsApp
          </a>

          {/* mobile quick actions: always one tap away */}
          <a href={telHref} aria-label="Call us" className="flex h-11 w-11 items-center justify-center rounded-[4px] border-2 border-kumkum text-kumkum lg:hidden">
            <Phone className="h-5 w-5" aria-hidden="true" />
          </a>
          <a href={wa} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="flex h-11 w-11 items-center justify-center rounded-[4px] bg-[#1fa855] text-white lg:hidden">
            <WhatsAppIcon className="h-5 w-5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center rounded-[4px] text-kumkum hover:bg-chandan lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* mobile menu */}
      <div
        id="mobile-menu"
        className={cn(
          "bg-kumkum-pattern absolute inset-x-0 top-full h-[calc(100dvh-72px)] overflow-y-auto transition duration-300 lg:hidden",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
        )}
      >
        <nav aria-label="Mobile" className="container-page py-4">
          <ul className="divide-y divide-white/10">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn("flex min-h-12 items-center py-3 text-base font-medium text-white", isActive(item.href) && "text-haldi")}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="mb-3 ml-3 border-l border-haldi/30 pl-4">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className={cn("flex min-h-11 items-center text-sm text-white/75", pathname === c.href && "text-haldi")}>
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <a href={telHref} className={buttonClass("outline-haldi", "lg")}>
              <Phone className="h-4 w-4" aria-hidden="true" /> Call Now
            </a>
            <a href={wa} target="_blank" rel="noopener noreferrer" className={buttonClass("whatsapp", "lg")}>
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
