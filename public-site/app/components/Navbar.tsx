"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useLanguage } from "../../../shared/i18n/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";
import SearchBar from "./SearchBar";

const NAV_LINKS = [
  { href: "/", label: "nav.home" },
  { href: "/exhibits", label: "nav.exhibits" },
  { href: "/workshops", label: "nav.workshops" },
  { href: "/team", label: "nav.team" },
];

const PANEL_IDS = {
  menu: "museum-navigation",
  search: "museum-search",
  language: "museum-language-options",
};

export default function Navbar() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [panel, setPanel] = useState<keyof typeof PANEL_IDS | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLElement | null>(null);
  const searchButton = useRef<HTMLButtonElement>(null);
  const languageButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const triggerRef = panel === "search" ? searchButton : panel === "language" ? languageButton : menuButton;

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const root = document.documentElement;
    const measureHeader = () => {
      root.style.setProperty("--museum-header-height", `${header.getBoundingClientRect().height}px`);
    };

    measureHeader();
    const observer = new ResizeObserver(measureHeader);
    observer.observe(header, { box: "border-box" });
    const desktop = window.matchMedia("(min-width: 60rem)");
    function closeMobileMenu(event: MediaQueryListEvent) {
      if (event.matches) setPanel((current) => current === "menu" ? null : current);
    }
    desktop.addEventListener("change", closeMobileMenu);
    return () => {
      observer.disconnect();
      desktop.removeEventListener("change", closeMobileMenu);
      root.style.removeProperty("--museum-header-height");
    };
  }, []);

  useEffect(() => {
    setPanel(null);
  }, [pathname]);

  useEffect(() => {
    if (!panel) return;

    if (panel === "menu") menuRef.current?.querySelector("a")?.focus({ preventScroll: true });

    const activePanel = document.getElementById(PANEL_IDS[panel]);
    function dismissOutside(event: Event) {
      const target = event.target as Node;
      if (!activePanel?.contains(target) && !triggerRef.current?.contains(target)) setPanel(null);
    }

    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("focusin", dismissOutside);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("focusin", dismissOutside);
    };
  }, [panel, triggerRef]);

  function dismissAndReturnFocus() {
    if (panel) triggerRef.current?.focus({ preventScroll: true });
    setPanel(null);
  }

  const links = NAV_LINKS.map(({ href, label }) => (
    <Link
      href={href}
      key={href}
      aria-current={pathname === href ? "page" : undefined}
      onNavigate={dismissAndReturnFocus}
    >
      {t(label)}
    </Link>
  ));

  return (
    <header
      className="museum-header"
      ref={headerRef}
      onKeyDown={(event) => {
        if (event.key === "Escape" && panel && !event.defaultPrevented) {
          event.preventDefault();
          dismissAndReturnFocus();
        }
      }}
    >
      <a className="museum-skip" href="#museum-content">
        {t("nav.skipToContent")}
      </a>
      <div className="museum-frame museum-header-inner">
        <Link className="museum-brand" href="/" onNavigate={dismissAndReturnFocus}>
          <Image src="/logos/fom-transparent.png" alt="" width={44} height={44} />
          <span>{t("nav.museumName")}</span>
        </Link>
        <nav className="museum-nav museum-nav-desktop" aria-label={t("nav.primary")}>
          {links}
        </nav>
        <div className="museum-header-controls">
          <button
            className="museum-header-control"
            ref={searchButton}
            type="button"
            onClick={() => setPanel(panel === "search" ? null : "search")}
            aria-label={t("common.search")}
            aria-expanded={panel === "search"}
            aria-controls={PANEL_IDS.search}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" aria-hidden="true">
              <circle cx="10.75" cy="10.75" r="6.25" />
              <path strokeLinecap="round" d="m15.25 15.25 4.25 4.25" />
            </svg>
            <span className="museum-search-label">{t("common.search")}</span>
          </button>
          <LanguageSwitcher
            triggerRef={languageButton}
            panelId={PANEL_IDS.language}
            open={panel === "language"}
            onOpen={() => setPanel("language")}
            onDismiss={dismissAndReturnFocus}
          />
          <button
            className="museum-header-control museum-menu-control"
            ref={menuButton}
            type="button"
            onClick={() => setPanel(panel === "menu" ? null : "menu")}
            aria-label={t("nav.toggleMenu")}
            aria-expanded={panel === "menu"}
            aria-controls={PANEL_IDS.menu}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" aria-hidden="true">
              <path d={panel === "menu" ? "m6 6 12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} />
            </svg>
          </button>
        </div>
      </div>
      <nav
        id={PANEL_IDS.menu}
        ref={(node) => {
          menuRef.current = node;
          if (node) node.inert = panel !== "menu";
        }}
        className="museum-nav museum-nav-mobile museum-header-panel"
        aria-label={t("nav.primary")}
        data-open={panel === "menu"}
      >
        {links}
      </nav>
      <SearchBar
        id={PANEL_IDS.search}
        open={panel === "search"}
        onDismiss={dismissAndReturnFocus}
        onNavigate={dismissAndReturnFocus}
      />
    </header>
  );
}
