"use client";

import Image from "next/image";
import { useState } from "react";
import type { Workshop } from "../../../shared/types";
import { useLanguage } from "../../../shared/i18n/LanguageContext";
import { getSupabaseImageSrc } from "../../lib/supabaseImageSrc";
import CollectionDialog from "./CollectionDialog";
import styles from "./collection.module.css";

interface WorkshopCardProps {
  workshop: Workshop;
  priority?: boolean;
}

export default function WorkshopCard({
  workshop,
  priority = false,
}: WorkshopCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [failedImage, setFailedImage] = useState<string | null>(null);
  const { locale } = useLanguage();
  const title = workshop.title_translations?.[locale] || workshop.title;
  const description =
    workshop.description_translations?.[locale] || workshop.description;
  const banner = workshop.image_url === failedImage ? null : workshop.image_url;

  const date = new Date(workshop.date);
  const dateFormat = new Intl.DateTimeFormat(locale, {
    dateStyle: "long",
    timeZone: "UTC",
  });
  const dateText = dateFormat.format(date);
  const dateParts = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).formatToParts(date);
  const day = dateParts.find(({ type }) => type === "day")?.value;
  const month = dateParts.find(({ type }) => type === "month")?.value;
  const year = dateParts.find(({ type }) => type === "year")?.value;

  return (
    <li className={styles.programRow}>
      <time dateTime={workshop.date} className={styles.programDate}>
        <span className="sr-only">{dateText}</span>
        <strong aria-hidden="true">{day}</strong>
        <span aria-hidden="true">{month} {year}</span>
      </time>
      <div className={styles.programText}>
        <h2>
          <button
            type="button"
            aria-haspopup="dialog"
            className={styles.recordButton}
            onClick={(event) => {
              event.currentTarget.focus({ preventScroll: true });
              setIsOpen(true);
            }}
          >
            <bdi>{title}</bdi>
          </button>
        </h2>
        {description && <p dir="auto">{description}</p>}
      </div>
      {banner && (
        <div className={styles.banner}>
          <Image
            src={getSupabaseImageSrc(banner)}
            unoptimized
            alt=""
            fill
            loading={priority ? "eager" : "lazy"}
            onError={() => setFailedImage(banner)}
          />
        </div>
      )}
      <svg className={styles.arrow} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 12h15m-6-6 6 6-6 6" />
      </svg>
      {isOpen && (
        <CollectionDialog title={title} imageUrl={banner} onClose={() => setIsOpen(false)}>
          <time dateTime={workshop.date}>{dateText}</time>
          {description && <p dir="auto">{description}</p>}
        </CollectionDialog>
      )}
    </li>
  );
}
