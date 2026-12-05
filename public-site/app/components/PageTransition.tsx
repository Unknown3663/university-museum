"use client";

import { usePathname } from "next/navigation";

export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div id="museum-content" className="museum-content" tabIndex={-1}>
      <div key={pathname} className="museum-page-entry">
        {children}
      </div>
    </div>
  );
}
