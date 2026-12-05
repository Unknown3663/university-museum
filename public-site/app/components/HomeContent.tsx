"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "../../../shared/i18n/LanguageContext";
import collegePhoto from "../../public/backgrounds/college-background.jpg";
import museumPhoto from "../../public/backgrounds/team-background.jpg";
import styles from "../home.module.css";

function Arrow() {
  return <span className={styles.arrow} aria-hidden="true">→</span>;
}

export function HeroIntro() {
  const { t } = useLanguage();

  return (
    <section className={styles.hero} aria-labelledby="museum-title">
      <div className={styles.heroMedia}>
        <Image
          src={museumPhoto}
          alt={t("home.hero.photoAlt")}
          fill
          sizes="(max-width: 47.5rem) and (orientation: portrait) 100vw, (max-aspect-ratio: 4/5) 100vw, 70vw"
          className={styles.heroPhoto}
          loading="eager"
          fetchPriority="high"
        />
      </div>
      <div className={`museum-frame ${styles.heroFrame}`}>
        <div className={styles.intro}>
          <p className={styles.label}>{t("footer.faculty")} · {t("footer.university")}</p>
          <h1 id="museum-title">{t("nav.museumName")}</h1>
          <p className={styles.summary}>{t("home.hero.subtitle")}</p>
          <Link className={styles.primaryLink} href="/exhibits">
            {t("home.hero.cta")} <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function MuseumStory() {
  const { t } = useLanguage();

  return (
    <section id="about" className={styles.story} aria-labelledby="about-title">
      <div className={`museum-frame ${styles.sectionFrame}`}>
        <div className={styles.storyText}>
          <h2 id="about-title">{t("home.about.title")}</h2>
          <p>{t("home.about.paragraph1")}</p>
          <p>{t("home.about.paragraph2")}</p>
          <p>{t("home.about.paragraph3")}</p>
        </div>
        <figure className={styles.campus}>
          <Image
            src={collegePhoto}
            alt={t("home.about.campusAlt")}
            placeholder="blur"
            sizes="(max-width: 47.5rem) 92vw, 45vw"
          />
          <figcaption>{t("footer.university")}</figcaption>
        </figure>
      </div>
    </section>
  );
}

export function MuseumAims() {
  const { t } = useLanguage();

  return (
    <section id="aims" className={styles.aims} aria-labelledby="aims-title">
      <div className={`museum-frame ${styles.sectionFrame}`}>
        <div className={styles.aimsText}>
          <h2 id="aims-title">{t("home.aims.title")}</h2>
          <p>{t("home.aims.paragraph1")}</p>
          <p>{t("home.aims.paragraph2")}</p>
        </div>
        <div className={styles.goals}>
          <h3>{t("home.aims.mainGoals")}</h3>
          <ol>
            <li>{t("home.aims.goal1")}</li>
            <li>{t("home.aims.goal2")}</li>
            <li>{t("home.aims.goal3")}</li>
            <li>{t("home.aims.goal4")}</li>
            <li>{t("home.aims.goal5")}</li>
          </ol>
        </div>
      </div>
    </section>
  );
}
