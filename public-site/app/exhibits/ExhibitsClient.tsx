"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import ExhibitCard from "../components/ExhibitCard";
import ExhibitDialog from "../components/ExhibitDialog";
import CollectionSkeleton from "../components/CollectionSkeleton";
import CollectionIntro from "../components/CollectionIntro";
import styles from "../components/collection.module.css";
import type { Exhibit } from "../../../shared/types";
import {
  EXHIBITS_PER_PAGE,
  MAX_EXHIBIT_SEARCH_LENGTH,
  type ExhibitPageData,
} from "../../lib/publicDataTypes";
import { useLanguage } from "../../../shared/i18n/LanguageContext";

interface ExhibitsClientProps {
  initialData: ExhibitPageData;
  initialSearch: string;
  initialSort: string;
  initialError?: boolean;
  linkedExhibit: Exhibit | null;
  exhibitLinkError?: "exhibits.linkUnavailable" | "exhibits.error";
}

interface CachedExhibitPage extends ExhibitPageData {
  cachedAt: number;
}

const CACHE_PREFIX = "museum-exhibits-v1:";
const CACHE_TTL_MS = 5 * 60 * 1000;

function buildRequestKey(page: number, search: string, sortBy: string) {
  return JSON.stringify({ page, search, sortBy, limit: EXHIBITS_PER_PAGE });
}

function getCachedPage(key: string): ExhibitPageData | null {
  try {
    const payload = sessionStorage.getItem(key);
    const entry = payload ? JSON.parse(payload) as CachedExhibitPage : null;

    return entry && Date.now() - entry.cachedAt < CACHE_TTL_MS ? entry : null;
  } catch {
    return null;
  }
}

function cachePage(key: string, data: ExhibitPageData) {
  try {
    sessionStorage.setItem(key, JSON.stringify({ ...data, cachedAt: Date.now() }));
  } catch {
    // Browsing the collection works when the browser disables storage.
  }
}

export default function ExhibitsClient({
  initialData,
  initialSearch,
  initialSort,
  initialError = false,
  linkedExhibit,
  exhibitLinkError,
}: ExhibitsClientProps) {
  const { locale, t } = useLanguage();
  const linkedId = useSearchParams().get("exhibit");
  const [selectedExhibit, setSelectedExhibit] = useState<Exhibit | null>(null);
  const activeExhibit =
    selectedExhibit && (!selectedExhibit.id || selectedExhibit.id === linkedId)
      ? selectedExhibit
      : linkedExhibit?.id === linkedId
        ? linkedExhibit
        : null;
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [request, setRequest] = useState({
    page: initialData.pagination.page,
    search: initialSearch,
    sortBy: initialSort,
  });
  const { page, search, sortBy } = request;
  const requestKey = buildRequestKey(page, search, sortBy);
  const [result, setResult] = useState(initialError ? null : { requestKey, data: initialData });
  const [failedKey, setFailedKey] = useState(initialError ? requestKey : null);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLParagraphElement>(null);
  const error = failedKey === requestKey;
  const loading = !error && result?.requestKey !== requestKey;
  const data = result?.data ?? initialData;

  useEffect(() => {
    if (!initialError && initialData.exhibits.length > 0) {
      const key = buildRequestKey(initialData.pagination.page, initialSearch, initialSort);
      cachePage(`${CACHE_PREFIX}${key}`, initialData);
    }
  }, [initialData, initialError, initialSearch, initialSort]);

  useEffect(() => {
    const query = searchQuery.trim();

    if (query !== search) {
      const timer = window.setTimeout(() => {
        setRequest((current) => ({ ...current, search: query, page: 1 }));
      }, 250);

      return () => window.clearTimeout(timer);
    }
  }, [searchQuery, search]);

  useEffect(() => {
    if (!loading) {
      return;
    }

    const controller = new AbortController();
    const cacheKey = `${CACHE_PREFIX}${requestKey}`;
    const cached = getCachedPage(cacheKey);

    if (cached) {
      setResult({ requestKey, data: cached });
      return;
    }

    const params = new URLSearchParams({
      page: String(page),
      limit: String(EXHIBITS_PER_PAGE),
      sort: sortBy,
    });
    if (search) {
      params.set("search", search);
    }

    async function loadExhibits() {
      try {
        const response = await fetch(`/api/exhibits?${params}`, {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Exhibit request failed (${response.status})`);
        }

        const data: ExhibitPageData = await response.json();
        if (!controller.signal.aborted) {
          cachePage(cacheKey, data);
          setResult({ requestKey, data });
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Error fetching exhibits:", error);
          setFailedKey(requestKey);
        }
      }
    }

    void loadExhibits();
    return () => controller.abort();
  }, [loading, page, requestKey, search, sortBy]);

  function goToPage(nextPage: number) {
    if (nextPage !== page) {
      setRequest({ ...request, page: nextPage });
      resultsRef.current?.focus({ preventScroll: true });
      toolbarRef.current?.scrollIntoView({
        block: "start",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    }
  }

  function selectExhibit(exhibit: Exhibit | null) {
    const url = new URL(window.location.href);
    if (exhibit?.id) {
      url.searchParams.set("exhibit", exhibit.id);
    } else {
      url.searchParams.delete("exhibit");
    }
    window.history.replaceState(null, "", url);
    setSelectedExhibit(exhibit);
  }

  const { exhibits, pagination } = data;
  const { total, totalPages } = pagination;
  const number = new Intl.NumberFormat(locale);
  const first = (page - 1) * EXHIBITS_PER_PAGE + 1;
  const pageNumbers = [...new Set([1, page - 1, page, page + 1, totalPages])]
    .filter((value) => value > 0 && value <= totalPages)
    .sort((a, b) => a - b);

  return (
    <main className={styles.page}>
      <CollectionIntro section="exhibits" />
      <div className={`${styles.content} museum-frame`}>
        {linkedId !== null && !activeExhibit && exhibitLinkError && (
          <p role="status" className={styles.notice}>{t(exhibitLinkError)}</p>
        )}

        <div ref={toolbarRef} className={styles.toolbar}>
          <div className={styles.search}>
            <svg aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" d="m21 21-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" />
            </svg>
            <input
              id="exhibits-search"
              name="search"
              type="search"
              placeholder={t("exhibits.searchPlaceholder")}
              value={searchQuery}
              maxLength={MAX_EXHIBIT_SEARCH_LENGTH}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setFailedKey(null);
              }}
              aria-label={t("exhibits.searchPlaceholder")}
              autoComplete="off"
            />
          </div>
          <div className={styles.sort}>
            <label htmlFor="exhibits-sort">{t("exhibits.sortBy")}</label>
            <select
              id="exhibits-sort"
              value={sortBy}
              onChange={(event) => {
                setFailedKey(null);
                setRequest({ page: 1, search: searchQuery.trim(), sortBy: event.target.value });
              }}
            >
              <option value="newest">{t("exhibits.sortNewest")}</option>
              <option value="oldest">{t("exhibits.sortOldest")}</option>
              <option value="az">{t("exhibits.sortAZ")}</option>
              <option value="za">{t("exhibits.sortZA")}</option>
            </select>
          </div>
        </div>

        <p className={styles.results} ref={resultsRef} role="status" tabIndex={-1}>
          {loading && t("exhibits.loading")}
          {!loading && !error && exhibits.length > 0 && t("exhibits.showing", {
            start: number.format(first),
            end: number.format(first + exhibits.length - 1),
            total: number.format(total),
          })}
          {!loading && !error && exhibits.length > 0 && search && (
            <>{" "}{t("exhibits.matching", { query: `\u2068${search}\u2069` })}</>
          )}
        </p>

        {loading ? (
          <CollectionSkeleton section="exhibits" />
        ) : error ? (
          <section className={styles.state}>
            <h2>{t("exhibits.error")}</h2>
            <button type="button" className={styles.action} onClick={() => setFailedKey(null)}>
              {t("common.retry")}
            </button>
          </section>
        ) : exhibits.length === 0 ? (
          <section className={styles.state}>
            <h2>{t("exhibits.noResults")}</h2>
            <p>{t(search ? "exhibits.noResultsDescription" : "exhibits.emptyDescription")}</p>
            {!search && page > 1 && (
              <button type="button" className={styles.action} onClick={() => goToPage(1)}>
                {t("exhibits.firstPage")}
              </button>
            )}
          </section>
        ) : (
          <>
            <section className={styles.grid} aria-label={t("exhibits.title")}>
              {exhibits.map((exhibit, index) => (
                <ExhibitCard
                  key={exhibit.id}
                  exhibit={exhibit}
                  priority={index === 0}
                  onOpen={() => selectExhibit(exhibit)}
                />
              ))}
            </section>

            {totalPages > 1 && (
              <nav className={styles.pagination} aria-label={t("exhibits.pagination")}>
                <button
                  type="button"
                  aria-label={t("exhibits.previous")}
                  onClick={() => goToPage(page - 1)}
                  disabled={page === 1}
                >
                  <span className={styles.pageControlLabel}>{t("exhibits.previous")}</span>
                  <span className={styles.pageDirection} aria-hidden="true">←</span>
                </button>
                <div className={styles.pageNumbers}>
                  {pageNumbers.map((value, index) => (
                    <span className={styles.pageOption} key={value}>
                      {index > 0 && value - pageNumbers[index - 1] > 1 && <span aria-hidden="true">…</span>}
                      <button
                        type="button"
                        onClick={() => goToPage(value)}
                        aria-current={page === value ? "page" : undefined}
                      >
                        {number.format(value)}
                      </button>
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  aria-label={t("exhibits.next")}
                  onClick={() => goToPage(page + 1)}
                  disabled={page === totalPages}
                >
                  <span className={styles.pageControlLabel}>{t("exhibits.next")}</span>
                  <span className={styles.pageDirection} aria-hidden="true">→</span>
                </button>
              </nav>
            )}
          </>
        )}
      </div>

      {activeExhibit && (
        <ExhibitDialog exhibit={activeExhibit} onClose={() => selectExhibit(null)} />
      )}
    </main>
  );
}
