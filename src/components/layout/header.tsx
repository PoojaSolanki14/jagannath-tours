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

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 md:gap-3" aria-label={`${site.name} — home`}>
      <Image src="/images/logo.png" alt="" width={128} height={128} priority className="h-14 w-14 shrink-0 max-[359px]:h-10 max-[359px]:w-10 md:h-16 md:w-16" />
      <span className="leading-none">
        <span className="block text-[22px] font-bold tracking-[-0.01em] text-navy max-[359px]:text-lg md:text-[26px]">Jagannath</span>
        <span className="mt-1 block text-[13px] font-medium text-muted max-[359px]:text-[11px] md:text-sm">Tours &amp; Travels</span>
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
        "sticky top-0 z-50 bg-white transition-shadow duration-200",
        scrolled && "shadow-[0_1px_0_var(--color-line),0_10px_24px_-18px_rgba(14,33,66,0.4)]",
      )}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-gold focus:px-4 focus:py-2 focus:text-navy">
        Skip to content
      </a>
      <div className="mx-auto flex h-20 w-full max-w-[1400px] px-5 md:h-[92px] md:px-8 items-center justify-between gap-4 max-[359px]:gap-2 max-[359px]:px-4">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center whitespace-nowrap xl:gap-1">
            {mainNav.map((item) =>
              item.children ? (
                <li key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    className={cn(
                      "flex h-11 items-center gap-1 rounded px-2.5 text-[15px] font-medium text-navy xl:px-3 xl:text-base transition hover:text-brand",
                      isActive(item.href) && "text-brand",
                    )}
                    aria-haspopup="true"
                  >
                    {item.label}
                    <ChevronDown className="h-4 w-4 transition group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden="true" />
                  </Link>
                  <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="w-64 overflow-hidden rounded-md border border-line bg-white py-2 shadow-[var(--shadow-lift)]">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            className={cn(
                              "block px-4 py-2.5 text-[15px] text-ink transition hover:bg-mist hover:text-navy",
                              pathname === c.href && "bg-mist font-semibold text-navy",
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
                      "relative flex h-11 items-center rounded px-2.5 text-[15px] font-medium text-navy xl:px-3 xl:text-base transition hover:text-brand",
                      isActive(item.href) && "font-semibold text-navy after:absolute after:inset-x-2.5 xl:after:inset-x-3 after:bottom-1 after:h-0.5 after:bg-brand",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2 max-[359px]:gap-1">
          <a href={telHref} className={buttonClass("outline-navy", "sm", "hidden xl:inline-flex")}>
            <Phone className="h-4 w-4" aria-hidden="true" /> Call Now
          </a>
          <a href={wa} target="_blank" rel="noopener noreferrer" className={buttonClass("whatsapp", "sm", "hidden lg:inline-flex")}>
            <WhatsAppIcon className="h-4 w-4" /> WhatsApp
          </a>

          {/* mobile quick actions: always one tap away */}
          <a href={telHref} aria-label="Call us" className="flex h-11 w-11 items-center justify-center rounded-md border border-line text-navy lg:hidden">
            <Phone className="h-5 w-5" aria-hidden="true" />
          </a>
          <a href={wa} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="flex h-11 w-11 items-center justify-center rounded-md bg-[#178044] text-white lg:hidden">
            <WhatsAppIcon className="h-5 w-5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center rounded-md text-navy hover:bg-mist lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* mobile menu */}
      <div
        id="mobile-menu"
        className={cn(
          "bg-navy absolute inset-x-0 top-full h-[calc(100dvh-80px)] overflow-y-auto transition duration-300 lg:hidden",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
        )}
      >
        <nav aria-label="Mobile" className="container-page py-4">
          <ul className="divide-y divide-white/10">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn("flex min-h-12 items-center py-3 text-base font-medium text-white", isActive(item.href) && "text-gold")}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="mb-3 ml-3 border-l border-gold/30 pl-4">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className={cn("flex min-h-11 items-center text-sm text-white/75", pathname === c.href && "text-gold")}>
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
            <a href={telHref} className={buttonClass("outline-gold", "lg")}>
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
