"use client";

import { useEffect, useRef, type RefObject } from "react";
import { getAvailableLocales, getLocaleDisplayName } from "../../../shared/i18n";
import { useLanguage } from "../../../shared/i18n/LanguageContext";

const locales = getAvailableLocales();

export default function LanguageSwitcher({
  triggerRef,
  panelId,
  open,
  onOpen,
  onDismiss,
}: {
  triggerRef: RefObject<HTMLButtonElement>;
  panelId: string;
  open: boolean;
  onOpen: () => void;
  onDismiss: () => void;
}) {
  const { locale, setLocale, t } = useLanguage();
  const options = useRef<Array<HTMLButtonElement | null>>([]);
  const openingIndex = useRef(0);

  useEffect(() => {
    if (open) options.current[openingIndex.current]?.focus();
  }, [open]);

  function showOptions(index: number) {
    if (open) {
      options.current[index]?.focus();
    } else {
      openingIndex.current = index;
      onOpen();
    }
  }

  return (
    <div className="museum-language">
      <button
        className="museum-header-control museum-language-control"
        id="museum-language-control"
        ref={triggerRef}
        type="button"
        aria-label={t("nav.language")}
        aria-describedby="museum-language-current"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => open ? onDismiss() : showOptions(locales.indexOf(locale))}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            showOptions(event.key === "ArrowDown" ? 0 : locales.length - 1);
          }
        }}
      >
        <svg className="museum-language-globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" aria-hidden="true">
          <circle cx="12" cy="12" r="8" />
          <ellipse cx="12" cy="12" rx="3.4" ry="8" />
          <path d="M4.75 9h14.5M4.75 15h14.5" />
        </svg>
        <span aria-hidden="true">{locale.slice(0, 2).toUpperCase()}</span>
        <svg className="museum-language-chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
          <path d="m4 6 4 4 4-4" />
        </svg>
      </button>
      <span className="sr-only" id="museum-language-current" lang={locale}>
        {getLocaleDisplayName(locale)}
      </span>
      <div
        className="museum-language-options museum-header-panel"
        id={panelId}
        role="menu"
        aria-labelledby="museum-language-control"
        data-open={open}
        ref={(node) => { if (node) node.inert = !open; }}
        onKeyDown={(event) => {
          const index = options.current.indexOf(event.target as HTMLButtonElement);
          if (event.key === "Tab" && event.shiftKey) {
            onDismiss();
          } else if (event.key === "ArrowDown") {
            showOptions((index + 1) % locales.length);
          } else if (event.key === "ArrowUp") {
            showOptions((index + locales.length - 1) % locales.length);
          } else if (event.key === "Home") {
            showOptions(0);
          } else if (event.key === "End") {
            showOptions(locales.length - 1);
          } else {
            return;
          }
          event.preventDefault();
        }}
      >
        {locales.map((value, index) => (
          <button
            key={value}
            ref={(node) => { options.current[index] = node; }}
            type="button"
            role="menuitemradio"
            aria-checked={locale === value}
            tabIndex={-1}
            onClick={() => {
              setLocale(value);
              onDismiss();
            }}
          >
            <span lang={value} dir="auto">{getLocaleDisplayName(value)}</span>
            {locale === value && (
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m3.5 8 3 3 6-6" />
              </svg>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
