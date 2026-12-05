"use client";

import Image from "next/image";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { useLanguage } from "../../../shared/i18n/LanguageContext";
import { getSupabaseImageSrc } from "../../lib/supabaseImageSrc";
import styles from "./collection.module.css";

interface CollectionDialogProps {
  title: string;
  imageUrl: string | null;
  children: ReactNode;
  onClose: () => void;
}

export default function CollectionDialog({
  title,
  imageUrl,
  children,
  onClose,
}: CollectionDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const { t } = useLanguage();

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

  function dismiss() {
    const dialog = dialogRef.current;
    if (!dialog?.open || dialog.hasAttribute("data-closing")) return;

    dialog.setAttribute("data-closing", "");
    // Keep the dialog modal until the exit finishes, then let the browser restore focus.
    const exit = dialog.getAnimations().map((animation) => animation.finished);
    void Promise.allSettled(exit).then(() => {
      if (dialog.isConnected && dialog.open) dialog.close();
    });
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className={styles.dialog}
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
    >
      <div className={styles.dialogTop}>
        <button
          type="button"
          onClick={dismiss}
          className={styles.close}
          aria-label={t("common.close")}
        >
          <svg aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
      {imageUrl && (
        <div className={styles.dialogImage}>
          <Image
            src={getSupabaseImageSrc(imageUrl)}
            unoptimized
            alt={title}
            width={1200}
            height={800}
            onError={(event) => { event.currentTarget.hidden = true; }}
          />
        </div>
      )}
      <div className={styles.dialogCaption}>
        <h2 id={titleId}><bdi>{title}</bdi></h2>
        {children}
      </div>
    </dialog>
  );
}
