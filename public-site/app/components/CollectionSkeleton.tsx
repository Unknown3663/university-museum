"use client";

import { useLanguage } from "../../../shared/i18n/LanguageContext";
import { EXHIBITS_PER_PAGE } from "../../lib/publicDataTypes";
import styles from "./collection.module.css";

interface CollectionSkeletonProps {
  section: "exhibits" | "workshops";
  routeLoading?: boolean;
}

export default function CollectionSkeleton({
  section,
  routeLoading = false,
}: CollectionSkeletonProps) {
  const { t } = useLanguage();
  const isExhibits = section === "exhibits";

  return (
    <>
      {routeLoading && (
        <>
          <p className="sr-only" role="status">{t(`${section}.loading`)}</p>
          {isExhibits && (
            <div aria-hidden="true">
              <div className={styles.toolbar}>
                <div className={styles.search}>
                  <div className={`${styles.placeholder} ${styles.controlPlaceholder} h-11 w-full`} />
                </div>
                <div className={styles.sort}>
                  <div className={`${styles.placeholder} h-4 w-12`} />
                  <div className={`${styles.placeholder} ${styles.controlPlaceholder} h-11 w-24`} />
                </div>
              </div>
              <div className={styles.results}>
                <div className={`${styles.placeholder} h-4 w-32`} />
              </div>
            </div>
          )}
        </>
      )}

      <div className={isExhibits ? styles.grid : styles.program} aria-hidden="true">
        {Array.from({ length: isExhibits ? EXHIBITS_PER_PAGE : 3 }, (_, index) => (
          isExhibits ? (
            <div className={styles.card} key={index}>
              <div className={`${styles.artwork} ${styles.placeholder}`} />
              <div className={styles.caption}>
                <div className={`${styles.placeholder} mt-1 h-6 w-3/4`} />
                <div className={`${styles.placeholder} mt-1 h-4 w-full`} />
                <div className={`${styles.placeholder} h-4 w-4/5`} />
              </div>
            </div>
          ) : (
            <div className={styles.programRow} key={index}>
              <div className={styles.programDate}>
                <div className={`${styles.placeholder} ${styles.datePlaceholder}`} />
                <div className={`${styles.placeholder} h-4 w-20 max-w-full`} />
              </div>
              <div className={styles.programText}>
                <div className={`${styles.placeholder} h-6 w-4/5`} />
                <div className={`${styles.placeholder} mt-2 h-4 w-full`} />
                <div className={`${styles.placeholder} mt-1 h-4 w-2/3`} />
              </div>
              {index === 0 && <div className={`${styles.banner} ${styles.placeholder}`} />}
            </div>
          )
        ))}
      </div>
    </>
  );
}
