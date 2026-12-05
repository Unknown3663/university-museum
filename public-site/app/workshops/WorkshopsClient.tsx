"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import CollectionIntro from "../components/CollectionIntro";
import WorkshopCard from "../components/WorkshopCard";
import styles from "../components/collection.module.css";
import type { Workshop } from "../../../shared/types";
import { useLanguage } from "../../../shared/i18n/LanguageContext";

interface WorkshopsClientProps {
  initialWorkshops: Workshop[];
  initialError?: boolean;
}

export default function WorkshopsClient({
  initialWorkshops,
  initialError = false,
}: WorkshopsClientProps) {
  const { t } = useLanguage();
  const router = useRouter();
  const [retrying, startTransition] = useTransition();

  return (
    <main className={styles.page}>
      <CollectionIntro section="workshops" />
      <div className={`${styles.content} museum-frame`}>
        {initialError ? (
          <section className={styles.state}>
            <h2>{t("workshops.error")}</h2>
            <button
              type="button"
              className={styles.action}
              disabled={retrying}
              onClick={() => startTransition(() => router.refresh())}
            >
              {t(retrying ? "workshops.loading" : "common.retry")}
            </button>
          </section>
        ) : initialWorkshops.length === 0 ? (
          <section className={styles.state}>
            <h2>{t("workshops.emptyTitle")}</h2>
            <p>{t("workshops.emptyDescription")}</p>
          </section>
        ) : (
          <ul className={styles.program} role="list">
            {initialWorkshops.map((workshop, index) => (
              <WorkshopCard
                key={workshop.id}
                workshop={workshop}
                priority={index === 0}
              />
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
