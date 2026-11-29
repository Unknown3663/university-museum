"use client";

import Image from "next/image";
import type { Exhibit } from "../../../shared/types";
import { useLanguage } from "../../../shared/i18n/LanguageContext";
import { getSupabaseImageSrc } from "../../lib/supabaseImageSrc";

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
  const { locale } = useLanguage();
  const title = exhibit.title_translations?.[locale] || exhibit.title;
  const description =
    exhibit.description_translations?.[locale] || exhibit.description;

  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-lg bg-white shadow-lg transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-2xl will-change-transform sm:rounded-xl">
      {exhibit.image_url && (
        <div className="overflow-hidden bg-gray-100">
          <Image
            src={getSupabaseImageSrc(exhibit.image_url)}
            unoptimized
            alt={title}
            width={1200}
            height={675}
            loading={priority ? "eager" : "lazy"}
            priority={priority}
            fetchPriority={priority ? "high" : "auto"}
            className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
      )}
      <div className="p-4 sm:p-5 md:p-6 flex-1 flex flex-col">
        <h3 className="text-lg sm:text-xl md:text-2xl font-serif font-bold text-gray-900 mb-2 line-clamp-2">
          {title}
        </h3>
        <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4 line-clamp-3 flex-1">
          {description}
        </p>
        {exhibit.category && (
          <span className="inline-block bg-blue-100 text-blue-800 text-xs sm:text-sm px-2.5 sm:px-3 py-1 rounded-full self-start">
            {exhibit.category}
          </span>
        )}
      </div>
      <button
        type="button"
        aria-label={title}
        aria-haspopup="dialog"
        onClick={onOpen}
        className="absolute inset-0 cursor-pointer rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-700 sm:rounded-xl"
      />
    </div>
  );
}
