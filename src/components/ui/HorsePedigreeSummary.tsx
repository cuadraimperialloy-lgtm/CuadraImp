'use client';

import React from 'react';
import type { Locale } from '@/types';
import { calculateHorseAge, cleanPedigreeName } from '@/lib/utils';

interface HorsePedigreeSummaryProps {
  sire: string | null;
  damsire: string | null;
  birthDate: string | null;
  heightM: number | null;
  lang: Locale;
  compact?: boolean;
  className?: string;
}

export function HorsePedigreeSummary({
  sire,
  damsire,
  birthDate,
  heightM,
  lang,
  compact = false,
  className = '',
}: HorsePedigreeSummaryProps) {
  const cleanSire = cleanPedigreeName(sire);
  const cleanDamsire = cleanPedigreeName(damsire);
  const ageText = calculateHorseAge(birthDate, lang);

  const specParts: string[] = [];
  if (ageText) {
    specParts.push(ageText);
  }
  if (heightM) {
    specParts.push(`${heightM.toFixed(2)} m`);
  }

  const hasPedigree = Boolean(cleanSire || cleanDamsire);
  const hasSpecs = specParts.length > 0;

  if (!hasPedigree && !hasSpecs) {
    return null;
  }

  const sireLabel = lang === 'es' ? 'Padre' : 'Sire';
  const damsireLabel = lang === 'es' ? 'Abuelo materno' : 'Maternal grandsire';

  return (
    <div className={`flex flex-col ${compact ? 'gap-1.5' : 'gap-2'} ${className}`}>
      {hasPedigree && (
        <div className="flex flex-col gap-1">
          {cleanSire && cleanDamsire && (
            <p
              className={`font-semibold text-tinta tracking-tight leading-snug ${
                compact ? 'text-[14px]' : 'text-[15px]'
              }`}
            >
              {cleanSire} × {cleanDamsire}
            </p>
          )}
          <ul
            className={`flex flex-col gap-0.5 text-tinta-diluida leading-snug ${
              compact ? 'text-[13px]' : 'text-[13.5px]'
            }`}
          >
            {cleanSire && (
              <li className="flex items-baseline gap-2">
                <span
                  aria-hidden="true"
                  className="w-1 h-1 rounded-full bg-bronce shrink-0 self-center"
                />
                <span>
                  {sireLabel}:{' '}
                  <span className="text-tinta font-medium">{cleanSire}</span>
                </span>
              </li>
            )}
            {cleanDamsire && (
              <li className="flex items-baseline gap-2">
                <span
                  aria-hidden="true"
                  className="w-1 h-1 rounded-full bg-bronce shrink-0 self-center"
                />
                <span>
                  {damsireLabel}:{' '}
                  <span className="text-tinta font-medium">{cleanDamsire}</span>
                </span>
              </li>
            )}
          </ul>
        </div>
      )}

      {hasSpecs && (
        <p
          className={`text-tinta-diluida tabular-specs ${
            compact ? 'text-[12.5px]' : 'text-[13px]'
          } ${hasPedigree ? 'pt-0.5' : ''}`}
        >
          {specParts.join(' · ')}
        </p>
      )}
    </div>
  );
}
