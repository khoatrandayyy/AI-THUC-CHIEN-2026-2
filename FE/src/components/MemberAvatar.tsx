"use client";

import { useState } from "react";

function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 0) return "?";
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
  return (first + last).toUpperCase() || "?";
}

export function MemberAvatar({
  src,
  alt,
  size = "md",
}: {
  src: string;
  alt: string;
  size?: "md" | "lg";
}) {
  const [hasError, setHasError] = useState(false);
  const sizeClasses =
    size === "lg" ? "h-20 w-20 text-xl" : "h-16 w-16 text-base";

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${sizeClasses} flex shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-slate-700 font-bold text-white shadow-sm`}
      >
        {getInitials(alt)}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setHasError(true)}
      className={`${sizeClasses} shrink-0 rounded-2xl border border-slate-200 bg-slate-100 object-cover shadow-sm`}
    />
  );
}
