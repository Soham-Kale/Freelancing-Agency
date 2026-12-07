"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Mail } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { navCta, navHref, navLinks, siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [sectionActive, setActive] = useState("#home");
  // Separate pages (such as /blog) highlight their own link; section links are only tracked on the homepage
  const pageLink = navLinks.find((l) => l.href.startsWith("/") && pathname.startsWith(l.href));
  const active = pageLink ? pageLink.href : onHome ? sectionActive : null;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view
  useEffect(() => {
    if (!onHome) return;
    const sections = navLinks
      .filter((l) => l.href.startsWith("#"))
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [onHome]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <nav
        aria-label="Main"
        className={cn(
          "mx-auto flex max-w-[78rem] items-center justify-between rounded-2xl px-4 py-3 transition-[background,border-color,box-shadow,padding] duration-500 md:px-5",
          scrolled || open
            ? "border border-border bg-white/90 shadow-card backdrop-blur-xl"
            : "border border-transparent",
        )}
      >
        <Link href="/" aria-label={`${siteConfig.name} home`} onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={navHref(link.href)}
                aria-current={active === link.href ? (link.href.startsWith("/") ? "page" : "true") : undefined}
                className={cn(
                  "relative block py-2 text-[14px] font-semibold leading-5 transition-colors duration-300",
                  active === link.href ? "text-primary" : "text-secondary hover:text-on-surface",
                )}
              >
                {active === link.href && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <span className="hidden sm:block">
            <ButtonLink href={navCta.href} size="sm">
              {navCta.label}
            </ButtonLink>
          </span>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-10 place-items-center rounded-full border border-tertiary bg-white text-on-surface lg:hidden"
          >
            {open ? <X className="size-[18px]" /> : <Menu className="size-[18px]" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-2 flex max-h-[calc(100dvh-6rem)] max-w-[78rem] flex-col overflow-y-auto rounded-2xl border border-border bg-white p-6 shadow-card-hover lg:hidden"
          >
            <ul className="flex flex-col">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.04 }}
                  className="border-b border-border last:border-0"
                >
                  <Link
                    href={navHref(link.href)}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center justify-between py-4 font-display text-[20px] font-semibold leading-6",
                      active === link.href ? "text-primary" : "text-secondary",
                    )}
                  >
                    {link.label}
                    {active === link.href && <span className="size-1.5 rounded-full bg-primary" aria-hidden />}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <ButtonLink href={navCta.href} onClick={() => setOpen(false)} className="mt-6 w-full">
              {navCta.label}
            </ButtonLink>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-5 inline-flex items-center gap-2 text-sm text-secondary hover:text-primary"
            >
              <Mail className="size-4" /> {siteConfig.email}
            </a>
            <SocialLinks className="mt-5" />
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
