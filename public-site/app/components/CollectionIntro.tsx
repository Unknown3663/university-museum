"use client";

import { useLanguage } from "../../../shared/i18n/LanguageContext";
import styles from "./collection.module.css";

export default function CollectionIntro({ section }: { section: "exhibits" | "workshops" }) {
  const { t } = useLanguage();

  return (
    <header className={`${styles.intro} ${section === "workshops" ? styles.workshopIntro : ""}`}>
      <div className={`${styles.introContent} museum-frame`}>
        <h1>{t(`${section}.title`)}</h1>
        <p>{t(`${section}.subtitle`)}</p>
      </div>
    </header>
  );
}
