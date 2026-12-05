"use client";

import Image from "next/image";
import { useLanguage } from "../../../shared/i18n/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="museum-footer">
      <div className="museum-frame">
        <div className="museum-footer-main">
          <div className="museum-footer-brand">
            <Image src="/logos/fom-transparent.png" alt="" width={56} height={56} />
            <div>
              <p className="museum-serif museum-footer-name">{t("nav.museumName")}</p>
              <p className="museum-footer-credit">{t("footer.faculty")} · {t("footer.university")}</p>
            </div>
          </div>
          <div className="museum-footer-marks">
            <Image src="/logos/college-logo.jpg" alt={t("footer.faculty")} width={60} height={60} />
            <Image src="/logos/uni-logo.jpg" alt={t("footer.university")} width={60} height={60} />
          </div>
        </div>
        <p className="museum-footer-copyright">
          {t("footer.copyright", { year: new Date().getFullYear() })}
        </p>
      </div>
    </footer>
  );
}
