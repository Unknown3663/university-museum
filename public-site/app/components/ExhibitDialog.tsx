"use client";

import type { Exhibit } from "../../../shared/types";
import { useLanguage } from "../../../shared/i18n/LanguageContext";
import CollectionDialog from "./CollectionDialog";

export default function ExhibitDialog({
  exhibit,
  onClose,
}: {
  exhibit: Exhibit;
  onClose: () => void;
}) {
  const { locale } = useLanguage();
  const title = exhibit.title_translations?.[locale] || exhibit.title;
  const description =
    exhibit.description_translations?.[locale] || exhibit.description;

  return (
    <CollectionDialog title={title} imageUrl={exhibit.image_url} onClose={onClose}>
      {exhibit.category && <small dir="auto">{exhibit.category}</small>}
      {description && <p dir="auto">{description}</p>}
    </CollectionDialog>
  );
}
