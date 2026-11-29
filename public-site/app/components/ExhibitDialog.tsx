"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Exhibit } from "../../../shared/types";
import { useLanguage } from "../../../shared/i18n/LanguageContext";
import { getSupabaseImageSrc } from "../../lib/supabaseImageSrc";

export default function ExhibitDialog({
  exhibit,
  onClose,
}: {
  exhibit: Exhibit;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { locale, t } = useLanguage();
  const title = exhibit.title_translations?.[locale] || exhibit.title;
  const description =
    exhibit.description_translations?.[locale] || exhibit.description;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="exhibit-dialog-title"
      className="m-auto w-[calc(100%-2rem)] max-w-4xl overflow-hidden rounded-2xl bg-white p-0 shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          event.currentTarget.close();
        }
      }}
    >
      <button
        type="button"
        onClick={() => dialogRef.current?.close()}
        className="absolute end-4 top-4 z-10 rounded-full bg-white/90 p-2 text-gray-800 shadow-lg transition-all hover:scale-110 hover:bg-white"
        aria-label={t("common.close")}
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>

      <div className="max-h-[90dvh] overflow-y-auto overscroll-contain">
        {exhibit.image_url && (
          <div className="relative flex w-full items-center justify-center bg-gray-100">
            <Image
              src={getSupabaseImageSrc(exhibit.image_url)}
              unoptimized
              alt={title}
              width={1200}
              height={800}
              className="h-auto max-h-[60vh] w-full object-contain"
              loading="eager"
            />
          </div>
        )}

        <div className={exhibit.image_url ? "p-6 sm:p-8" : "p-6 pe-16 sm:p-8 sm:pe-16"}>
          <div className="mb-4">
            {exhibit.category && (
              <span className="mb-4 inline-block rounded-full bg-blue-100 px-2.5 py-1 text-xs text-blue-800 sm:px-3 sm:text-sm">
                {exhibit.category}
              </span>
            )}
            <h2
              id="exhibit-dialog-title"
              className="font-serif text-2xl font-bold text-gray-900 sm:text-3xl md:text-4xl"
            >
              {title}
            </h2>
          </div>
          <p className="whitespace-pre-wrap text-base leading-relaxed text-gray-700 sm:text-lg">
            {description}
          </p>
        </div>
      </div>
    </dialog>
  );
}
