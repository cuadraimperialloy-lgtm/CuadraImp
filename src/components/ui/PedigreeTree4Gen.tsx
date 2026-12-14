'use client';

import React from 'react';
import type { HorsePedigree, Locale } from '@/types';

interface PedigreeTree4GenProps {
  horseName: string;
  registrationNumber?: string | null;
  pedigree: HorsePedigree;
  lang: Locale;
}

function splitAncestor(raw: string): { name: string; predicate: string | null } {
  const match = raw.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  if (!match) {
    return { name: raw.trim(), predicate: null };
  }
  return {
    name: match[1].trim(),
    predicate: match[2].trim(),
  };
}

function AncestorCell({
  raw,
  isMale,
  roleLabel,
  tier,
  isMaternalStart = false,
}: {
  raw: string;
  isMale: boolean;
  roleLabel?: string;
  tier: 1 | 2 | 3 | 4;
  isMaternalStart?: boolean;
}) {
  const { name, predicate } = splitAncestor(raw);

  const paddingClass =
    tier === 1
      ? 'px-3.5 py-3'
      : tier === 2
        ? 'px-3 py-2.5'
        : tier === 3
          ? 'px-2.5 py-2'
          : 'px-2.5 py-1.5';

  const nameClass =
    tier === 1
      ? 'text-[14px] font-semibold'
      : tier === 2
        ? 'text-[13px] font-semibold'
        : tier === 3
          ? 'text-[12px] font-medium'
          : 'text-[11.5px] font-medium';

  const predClass =
    tier === 1
      ? 'text-[11px]'
      : tier === 2
        ? 'text-[10.5px]'
        : 'text-[10px]';

  return (
    <div
      className={`flex flex-col justify-center h-full border-b border-linea/80 last:border-b-0 ${
        isMaternalStart ? 'border-t-2 border-t-bronce/40' : ''
      } ${paddingClass} ${
        isMale
          ? 'bg-niebla border-l-2 border-l-bronce/70'
          : 'bg-arena/35 border-l-2 border-l-linea'
      }`}
    >
      {roleLabel && (
        <span className="block text-[9px] uppercase tracking-[0.16em] text-bronce font-semibold mb-0.5 leading-none">
          {roleLabel}
        </span>
      )}
      <span className={`block text-tinta leading-tight ${nameClass}`}>
        {name}
      </span>
      {predicate && (
        <span
          className={`block text-tinta-diluida leading-tight mt-0.5 ${predClass}`}
        >
          {predicate}
        </span>
      )}
    </div>
  );
}

export function PedigreeTree4Gen({
  horseName,
  registrationNumber,
  pedigree,
  lang,
}: PedigreeTree4GenProps) {
  const gen1Labels =
    lang === 'es' ? ['Padre', 'Madre'] : ['Sire', 'Dam'];
  const gen2Labels =
    lang === 'es'
      ? ['Abuelo paterno', 'Abuela paterna', 'Abuelo materno', 'Abuela materna']
      : [
          'Paternal grandsire',
          'Paternal granddam',
          'Maternal grandsire',
          'Maternal granddam',
        ];

  const colHeaders =
    lang === 'es'
      ? [
          'Gen. 1 · Padres',
          'Gen. 2 · Abuelos',
          'Gen. 3 · Bisabuelos',
          'Gen. 4 · Tatarabuelos',
        ]
      : [
          'Gen. 1 · Parents',
          'Gen. 2 · Grandparents',
          'Gen. 3 · Great-Grandparents',
          'Gen. 4 · 2nd Great-Grandparents',
        ];

  return (
    <div className="w-full">
      {/* Subtle Legend & Scroll Hint */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-[11px] text-tinta-diluida">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-[2px] bg-niebla border border-linea border-l-2 border-l-bronce/70" />
            <span>{lang === 'es' ? 'Macho (Semental)' : 'Stallion (Male)'}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-[2px] bg-arena/60 border border-linea" />
            <span>{lang === 'es' ? 'Hembra (Yegua)' : 'Mare (Female)'}</span>
          </span>
        </div>
        <span className="lg:hidden text-[10.5px] uppercase tracking-[0.14em] text-bronce font-medium">
          {lang === 'es'
            ? 'Deslice para ver las 4 generaciones →'
            : 'Swipe to view all 4 generations →'}
        </span>
      </div>

      {/* Horizontal Scroll Wrapper for Mobile / Tablet */}
      <div className="overflow-x-auto pb-1 -mx-1 px-1">
        <div className="min-w-[820px] border border-linea rounded-[14px] overflow-hidden bg-niebla shadow-xs">
          {/* Subject Horse Banner */}
          <div className="bg-polder text-niebla px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-[#C6B28A]/35">
            <div className="flex items-center gap-2.5">
              <span className="text-[10px] uppercase tracking-[0.2em] text-champagne font-semibold">
                {lang === 'es' ? 'EJEMPLAR' : 'HORSE'}
              </span>
              <span className="text-niebla/40">·</span>
              <strong className="font-display-split font-bold text-[18px] uppercase tracking-wide text-niebla leading-none">
                {horseName}
              </strong>
            </div>
            <span className="text-[10.5px] uppercase tracking-[0.16em] text-champagne tabular-specs">
              {registrationNumber
                ? `KFPS #${registrationNumber} · `
                : ''}
              {lang === 'es' ? 'PEDIGRÍ 4 GENERACIONES' : '4-GENERATION PEDIGREE'}
            </span>
          </div>

          {/* 4 Generation Column Headers */}
          <div className="grid grid-cols-4 bg-arena border-b border-linea divide-x divide-linea">
            {colHeaders.map((title) => (
              <div
                key={title}
                className="px-3 py-2 text-[10px] uppercase tracking-[0.16em] text-tinta-diluida font-semibold"
              >
                {title}
              </div>
            ))}
          </div>

          {/* 4 Aligned Bracket Columns (2 / 4 / 8 / 16) */}
          <div className="grid grid-cols-4 divide-x divide-linea">
            {/* Generation 1: 2 Parents */}
            <div className="grid grid-rows-2">
              {pedigree.gen1.map((anc, idx) => (
                <AncestorCell
                  key={`g1-${idx}`}
                  raw={anc}
                  isMale={idx % 2 === 0}
                  roleLabel={gen1Labels[idx]}
                  tier={1}
                  isMaternalStart={idx === 1}
                />
              ))}
            </div>

            {/* Generation 2: 4 Grandparents */}
            <div className="grid grid-rows-4">
              {pedigree.gen2.map((anc, idx) => (
                <AncestorCell
                  key={`g2-${idx}`}
                  raw={anc}
                  isMale={idx % 2 === 0}
                  roleLabel={gen2Labels[idx]}
                  tier={2}
                  isMaternalStart={idx === 2}
                />
              ))}
            </div>

            {/* Generation 3: 8 Great-Grandparents */}
            <div className="grid grid-rows-8">
              {pedigree.gen3.map((anc, idx) => (
                <AncestorCell
                  key={`g3-${idx}`}
                  raw={anc}
                  isMale={idx % 2 === 0}
                  tier={3}
                  isMaternalStart={idx === 4}
                />
              ))}
            </div>

            {/* Generation 4: 16 2nd Great-Grandparents */}
            <div className="grid grid-rows-[repeat(16,minmax(0,1fr))]">
              {pedigree.gen4.map((anc, idx) => (
                <AncestorCell
                  key={`g4-${idx}`}
                  raw={anc}
                  isMale={idx % 2 === 0}
                  tier={4}
                  isMaternalStart={idx === 8}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
