"use client";

import Image from "next/image";
import { useState } from "react";
import type { Exhibit } from "../../../shared/types";
import { useLanguage } from "../../../shared/i18n/LanguageContext";
import { getSupabaseImageSrc } from "../../lib/supabaseImageSrc";
import styles from "./collection.module.css";

interface ExhibitCardProps {
  exhibit: Exhibit;
  priority?: boolean;
  onOpen: () => void;
}

export default function ExhibitCard({
  exhibit,
  priority = false,
  onOpen,
}: ExhibitCardProps) {
  const { locale, t } = useLanguage();
  const [failedImage, setFailedImage] = useState<string | null>(null);
  const title = exhibit.title_translations?.[locale] || exhibit.title;
  const description =
    exhibit.description_translations?.[locale] || exhibit.description;

  return (
    <article className={styles.card}>
      <div className={styles.artwork}>
        {exhibit.image_url && exhibit.image_url !== failedImage ? (
          <Image
            src={getSupabaseImageSrc(exhibit.image_url)}
            unoptimized
            alt={title}
            fill
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            onError={() => setFailedImage(exhibit.image_url)}
          />
        ) : (
          <p>{t("exhibits.noImage")}</p>
        )}
      </div>
      <div className={styles.caption}>
        <h2>
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={(event) => {
              event.currentTarget.focus({ preventScroll: true });
              onOpen();
            }}
            className={styles.recordButton}
          >
            <bdi>{title}</bdi>
          </button>
        </h2>
        {description && <p dir="auto">{description}</p>}
        {exhibit.category && <small dir="auto">{exhibit.category}</small>}
        <svg className={styles.arrow} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 12h15m-6-6 6 6-6 6" />
        </svg>
      </div>
    </article>
  );
}
