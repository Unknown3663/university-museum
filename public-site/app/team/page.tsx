"use client";

import Image from "next/image";
import { useLanguage } from "../../../shared/i18n/LanguageContext";
import reliefTexture from "../../public/backgrounds/hieroglyphics-background.jpg";
import styles from "./team.module.css";

const FACULTY = [
  { name: "Prof. Samar Mustafa", role: "collegeDean" },
  { name: "Prof. Engy Elkilany", role: "collegeViceDean" },
  { name: "Prof. Doaa Abd El Motaal", role: "collegeViceDean" },
  { name: "Dr. Gehad Mohamed", role: "initiativeCoordinator" },
];

const TEAM_MEMBERS = [
  { name: "Ezzat Maged", role: "webDeveloper" },
  { name: "Mohand Hesham", role: "teamLeader" },
  { name: "Ziad Khalaf", role: "curator" },
  { name: "Mahmoud Farghly", role: "curator" },
  { name: "Malak Amr", role: "curator" },
  { name: "Rogena Hany", role: "curator" },
  { name: "Shahd Esaam", role: "curator" },
  { name: "Shahd Ahmad", role: "curator" },
  { name: "Hanin Ahmed", role: "curator" },
  { name: "Login Ahmed", role: "curator" },
  { name: "Wannas Rizk", role: "curator" },
  { name: "Mustafa Amir", role: "curator" },
];

export default function Team() {
  const { t } = useLanguage();

  return (
    <main className={styles.page}>
      <header className={styles.intro}>
        <div className={styles.relief}>
          <Image
            src={reliefTexture}
            alt=""
            fill
            sizes="(max-width: 47.5rem) 100vw, 62vw"
            className={styles.reliefImage}
          />
        </div>
        <div className={`museum-frame ${styles.introFrame}`}>
          <h1>{t("team.title")}</h1>
          <p>{t("team.subtitle")}</p>
        </div>
      </header>

      <div className={`museum-frame ${styles.directory}`}>
        <People title={t("team.faculty")} members={FACULTY} />
        <People title={t("team.initiativeTeam")} members={TEAM_MEMBERS} />
      </div>
    </main>
  );
}

function People({
  title,
  members,
}: {
  title: string;
  members: { name: string; role: string }[];
}) {
  const { t } = useLanguage();

  return (
    <section className={styles.group}>
      <h2>{title}</h2>
      <ul className={styles.people}>
        {members.map((member) => (
          <li key={member.name}>
            <bdi lang="en">{member.name}</bdi>
            <p>{t(`team.roles.${member.role}`)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
