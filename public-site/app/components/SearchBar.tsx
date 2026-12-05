"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../../shared/i18n/LanguageContext";
import { MAX_EXHIBIT_SEARCH_LENGTH, type ExhibitPageData } from "../../lib/publicDataTypes";
import { getSupabaseImageSrc } from "../../lib/supabaseImageSrc";

export default function SearchBar({
  id,
  open,
  onDismiss,
  onNavigate,
}: {
  id: string;
  open: boolean;
  onDismiss: () => void;
  onNavigate: () => void;
}) {
  const { locale, t } = useLanguage();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [input, setInput] = useState("");
  const [result, setResult] = useState<{
    query: string;
    data?: ExhibitPageData;
  } | null>(null);
  const query = input.trim();
  const canSearch = query.length >= 2;
  const settled = result?.query === query ? result : null;
  const searchHref = `/exhibits?search=${encodeURIComponent(query)}`;

  useEffect(() => {
    if (open) inputRef.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    if (!open || !canSearch) return;
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const response = await fetch(`/api/exhibits?search=${encodeURIComponent(query)}&limit=5`, {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("Exhibit search failed");
        const data: ExhibitPageData = await response.json();
        if (!Array.isArray(data?.exhibits)) throw new Error("Invalid exhibit search response");
        if (!controller.signal.aborted) setResult({ query, data });
      } catch {
        if (!controller.signal.aborted) setResult({ query });
      }
    }, 300);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [canSearch, open, query]);

  const results = settled?.data?.exhibits.filter((record) => record.published === true && record.id) ?? [];
  const status = !canSearch
    ? t("search.minimum")
    : !settled
      ? t("search.searching")
      : !settled.data
        ? t("search.error")
        : results.length === 0
          ? t("search.noResults", { query })
          : "";

  return (
    <div id={id} className="museum-search" ref={(node) => { if (node) node.inert = !open; }}>
      <form
        className="museum-search-content museum-header-panel"
        data-open={open}
        role="search"
        aria-label={t("search.collection")}
        onSubmit={(event) => {
          event.preventDefault();
          if (!canSearch) return;
          onNavigate();
          router.push(searchHref);
        }}
      >
        <div className="museum-search-field">
          <div className="museum-search-input">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" aria-hidden="true">
              <circle cx="10.75" cy="10.75" r="6.25" />
              <path strokeLinecap="round" d="m15.25 15.25 4.25 4.25" />
            </svg>
            <input
              ref={inputRef}
              type="search"
              name="q"
              dir="auto"
              value={input}
              onChange={(event) => {
                if (event.target.value.trim() !== query) setResult(null);
                setInput(event.target.value);
              }}
              maxLength={MAX_EXHIBIT_SEARCH_LENGTH}
              placeholder={t("search.exhibitPlaceholder")}
              aria-label={t("search.collection")}
              autoComplete="off"
            />
            <button type="submit" className="museum-search-submit" disabled={!canSearch} aria-label={t("common.search")}>
              <span className="museum-search-submit-label">{t("common.search")}</span>
              <svg className="museum-direction-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4.5 12h15m-5-5 5 5-5 5" />
              </svg>
            </button>
          </div>
          <button
            type="button"
            className="museum-header-control"
            onClick={onDismiss}
            aria-label={t("common.close")}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <p className={status ? "museum-search-status" : "sr-only"} role="status">
          {status || t("search.available")}
        </p>
        {results.length > 0 && (
          <>
            <ul className="museum-search-results">
              {results.map((exhibit) => (
                <li key={exhibit.id}>
                  <Link
                    href={`/exhibits?exhibit=${encodeURIComponent(String(exhibit.id))}`}
                    onNavigate={onNavigate}
                    prefetch={false}
                  >
                    <span className="museum-search-thumbnail">
                      {exhibit.image_url && (
                        <Image
                          src={getSupabaseImageSrc(exhibit.image_url)}
                          unoptimized
                          alt=""
                          width={48}
                          height={48}
                        />
                      )}
                    </span>
                    <span className="museum-search-copy">
                      <span className="museum-search-title" dir="auto">
                        {exhibit.title_translations?.[locale] || exhibit.title}
                      </span>
                      <span className="museum-search-description" dir="auto">
                        {exhibit.description_translations?.[locale] || exhibit.description}
                      </span>
                    </span>
                    <span className="museum-direction-arrow" aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link className="museum-search-all" href={searchHref} onNavigate={onNavigate} prefetch={false}>
              {t("search.viewAll")}
              <span className="museum-direction-arrow" aria-hidden="true">→</span>
            </Link>
          </>
        )}
      </form>
    </div>
  );
}
