"use client";

import React from "react";
import type { GlossaryTerm } from "@/types/book";
import { useLocale } from "./LocaleProvider";

interface GlossaryTextProps {
  text: string;
  glossary: GlossaryTerm[];
  activeTerm?: GlossaryTerm | null;
  onSelectTerm: (term: GlossaryTerm) => void;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function GlossaryText({
  text,
  glossary,
  activeTerm,
  onSelectTerm,
}: GlossaryTextProps) {
  const { t } = useLocale();

  if (!glossary.length) {
    return <>{text}</>;
  }

  // Sort longer terms first so multi-word phrases match before single words
  const sortedTerms = [...glossary]
    .filter((g) => g.term.trim().length > 0)
    .sort((a, b) => b.term.length - a.term.length);

  if (!sortedTerms.length) return <>{text}</>;

  const pattern = sortedTerms.map((g) => escapeRegExp(g.term.trim())).join("|");
  const regex = new RegExp(`(${pattern})`, "gi");
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, idx) => {
        const matched = sortedTerms.find(
          (g) => g.term.trim().toLowerCase() === part.toLowerCase()
        );
        if (!matched) {
          return <React.Fragment key={idx}>{part}</React.Fragment>;
        }
        const isActive =
          activeTerm?.term.trim().toLowerCase() ===
          matched.term.trim().toLowerCase();
        return (
          <button
            key={idx}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelectTerm(matched)}
            className="lumen-term inline"
            title={t.glossary.termTooltip(matched.term)}
          >
            {part}
          </button>
        );
      })}
    </>
  );
}
