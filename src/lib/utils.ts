import type { DomaLevel, HorsePedigree, HorseSex, HorseStatus, Locale } from '@/types';

/**
 * Calcula la edad real en años (o meses si es menor de 1 año) desde la fecha de nacimiento (YYYY-MM-DD).
 * Nunca devuelve una edad fija ni inventada. Si no hay birthDate, devuelve null.
 */
export function calculateHorseAge(
  birthDate: string | null | undefined,
  lang: Locale,
  referenceDate: Date = new Date()
): string | null {
  if (!birthDate) return null;
  const parts = birthDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return null;

  const [birthYear, birthMonth, birthDay] = parts;
  let totalMonths =
    (referenceDate.getFullYear() - birthYear) * 12 +
    (referenceDate.getMonth() + 1 - birthMonth);
  if (referenceDate.getDate() < birthDay) {
    totalMonths -= 1;
  }

  if (totalMonths < 0) return null;

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (years === 0) {
    const safeMonths = Math.max(1, months);
    if (lang === 'es') {
      return `${safeMonths} ${safeMonths === 1 ? 'mes' : 'meses'}`;
    }
    return `${safeMonths} ${safeMonths === 1 ? 'month' : 'months'}`;
  }

  if (months === 0) {
    if (lang === 'es') {
      return `${years} ${years === 1 ? 'año' : 'años'}`;
    }
    return `${years} ${years === 1 ? 'year' : 'years'}`;
  }

  if (lang === 'es') {
    return `${years} ${years === 1 ? 'año' : 'años'} ${months} ${months === 1 ? 'mes' : 'meses'
      }`;
  }
  return `${years} ${years === 1 ? 'year' : 'years'} ${months} ${months === 1 ? 'month' : 'months'
    }`;
}

export function getHorseAgeMonths(
  birthDate: string | null | undefined,
  referenceDate: Date = new Date()
): number | null {
  if (!birthDate) return null;
  const parts = birthDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return null;
  const [birthYear, birthMonth, birthDay] = parts;
  let months =
    (referenceDate.getFullYear() - birthYear) * 12 +
    (referenceDate.getMonth() + 1 - birthMonth);
  if (referenceDate.getDate() < birthDay) months -= 1;
  return months;
}

export function formatDomaLevel(level: DomaLevel, lang: Locale): string | null {
  if (!level) return null;
  const mapEs: Record<Exclude<DomaLevel, null>, string> = {
    potro: 'Potro',
    iniciando_rienda: 'Iniciando rienda',
    con_rienda: 'Con rienda',
    alta_escuela: 'Alta escuela',
  };
  const mapEn: Record<Exclude<DomaLevel, null>, string> = {
    potro: 'Colt / In hand',
    iniciando_rienda: 'Started under saddle',
    con_rienda: 'Ridden',
    alta_escuela: 'High school dressage',
  };
  return lang === 'es' ? mapEs[level] : mapEn[level];
}

export function formatHorseSex(sex: HorseSex | null, lang: Locale): string | null {
  if (!sex) return null;
  const mapEs: Record<HorseSex, string> = {
    semental: 'Macho entero',
    entero: 'Macho entero',
    castrado: 'Castrado',
    yegua: 'Yegua',
    potro: 'Potro',
  };
  const mapEn: Record<HorseSex, string> = {
    semental: 'Stallion',
    entero: 'Stallion',
    castrado: 'Gelding',
    yegua: 'Mare',
    potro: 'Colt',
  };
  return lang === 'es' ? mapEs[sex] : mapEn[sex];
}

export function formatHorseStatus(status: HorseStatus, lang: Locale): string {
  const mapEs: Record<HorseStatus, string> = {
    draft: 'Borrador',
    available: 'Disponible',
    en_route: 'En camino desde Holanda',
    reserved: 'Apartado',
    sold: 'Vendido',
    archived: 'Archivado',
  };
  const mapEn: Record<HorseStatus, string> = {
    draft: 'Draft',
    available: 'Available',
    en_route: 'En route from the Netherlands',
    reserved: 'Reserved',
    sold: 'Sold',
    archived: 'Archived',
  };
  return lang === 'es' ? mapEs[status] : mapEn[status];
}

export function generateFolio(): string {
  const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  let code = '';
  for (let i = 0; i < 4; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `CIL-${code}`;
}

/**
 * Formatea el número de microchip ocultando todos los dígitos excepto los últimos 4.
 * Por seguridad y privacidad, nunca se muestra el número completo de 15 dígitos.
 */
export function getLast4MicrochipDigits(
  microchip: string | null | undefined
): string | null {
  if (!microchip) return null;
  const digitsOnly = microchip.replace(/\D/g, '');
  if (!digitsOnly) return null;
  return digitsOnly.slice(-4);
}

export function formatMaskedMicrochip(
  microchip: string | null | undefined,
  asciiOnly = false
): string | null {
  const last4 = getLast4MicrochipDigits(microchip);
  if (!last4) return null;
  return asciiOnly ? `***********${last4}` : `•••••••••••${last4}`;
}

/**
 * Limpia el nombre genealógico quitando predicados entre paréntesis:
 * ej. "Hilbrand 525 (Sport AAA)" -> "Hilbrand 525"
 */
export function cleanPedigreeName(name: string | null | undefined): string {
  if (!name) return '';
  return name.replace(/\s*\([^)]*\)/g, '').trim();
}

export const SOLD_PUBLIC_VISIBILITY_DAYS = 30;

/**
 * Devuelve la fecha efectiva de venta (YYYY-MM-DD o ISO) para un ejemplar vendido.
 * Si se marcó vendido directamente en database.json sin capturar soldAt, usa updatedAt.
 */
export function getEffectiveSoldDate(horse: {
  status: HorseStatus;
  soldAt?: string | null;
  updatedAt?: string;
}): Date | null {
  if (horse.status !== 'sold') return null;
  const raw = horse.soldAt || horse.updatedAt;
  if (!raw) return null;
  const parsed = new Date(raw.length === 10 ? `${raw}T12:00:00Z` : raw);
  return isNaN(parsed.getTime()) ? null : parsed;
}

/**
 * Calcula cuántos días han pasado desde que se marcó como vendido.
 */
export function getDaysSinceSold(
  horse: { status: HorseStatus; soldAt?: string | null; updatedAt?: string },
  referenceDate: Date = new Date()
): number | null {
  const soldDate = getEffectiveSoldDate(horse);
  if (!soldDate) return null;
  const diffMs = referenceDate.getTime() - soldDate.getTime();
  return Math.floor(diffMs / (24 * 60 * 60 * 1000));
}

/**
 * Regla de negocio: un ejemplar vendido permanece visible en el sitio público
 * durante 30 días (1 mes) y después se oculta automáticamente del sitio público
 * (jamás se elimina del panel administrativo).
 */
export function isSoldHorseHiddenFromPublicSite(
  horse: { status: HorseStatus; soldAt?: string | null; updatedAt?: string },
  referenceDate: Date = new Date()
): boolean {
  const days = getDaysSinceSold(horse, referenceDate);
  if (days === null) return false;
  return days >= SOLD_PUBLIC_VISIBILITY_DAYS;
}

/**
 * Extrae todos los machos (sementales KFPS) presentes en las 4 generaciones de un ejemplar.
 * En el árbol KFPS, los índices pares (0, 2, 4, ...) de cada generación son machos.
 */
export function getHorseMaleAncestors(horse: {
  sire?: string | null;
  damsire?: string | null;
  pedigree?: HorsePedigree | null;
}): { gen12: string[]; gen34: string[]; all: string[] } {
  const gen12Set = new Set<string>();
  const gen34Set = new Set<string>();

  const add12 = (raw?: string | null) => {
    const clean = cleanPedigreeName(raw);
    if (clean) gen12Set.add(clean);
  };
  const add34 = (raw?: string | null) => {
    const clean = cleanPedigreeName(raw);
    if (clean) gen34Set.add(clean);
  };

  add12(horse.sire);
  add12(horse.damsire);

  if (horse.pedigree) {
    add12(horse.pedigree.gen1[0]);
    add12(horse.pedigree.gen2[0]);
    add12(horse.pedigree.gen2[2]);
    for (let i = 0; i < horse.pedigree.gen3.length; i += 2) {
      add34(horse.pedigree.gen3[i]);
    }
    for (let i = 0; i < horse.pedigree.gen4.length; i += 2) {
      add34(horse.pedigree.gen4[i]);
    }
  }

  const allSet = new Set<string>([...gen12Set, ...gen34Set]);
  return {
    gen12: Array.from(gen12Set),
    gen34: Array.from(gen34Set),
    all: Array.from(allSet),
  };
}

/**
 * Devuelve el parentesco más cercano de un semental (nombre limpio) dentro del árbol de 4 generaciones.
 */
export function getMaleAncestorRole(
  horse: {
    sire?: string | null;
    damsire?: string | null;
    pedigree?: HorsePedigree | null;
  },
  cleanStallion: string,
  lang: Locale
): string | null {
  if (!cleanStallion) return null;
  const roles: string[] = [];

  if (
    cleanPedigreeName(horse.sire) === cleanStallion ||
    cleanPedigreeName(horse.pedigree?.gen1?.[0]) === cleanStallion
  ) {
    roles.push(lang === 'es' ? 'Padre' : 'Sire');
  }
  if (cleanPedigreeName(horse.pedigree?.gen2?.[0]) === cleanStallion) {
    roles.push(lang === 'es' ? 'Abuelo paterno' : 'Paternal grandsire');
  }
  if (
    cleanPedigreeName(horse.damsire) === cleanStallion ||
    cleanPedigreeName(horse.pedigree?.gen2?.[2]) === cleanStallion
  ) {
    roles.push(lang === 'es' ? 'Abuelo materno' : 'Maternal grandsire');
  }

  if (roles.length > 0) return roles.join(' · ');

  if (horse.pedigree) {
    for (let i = 0; i < horse.pedigree.gen3.length; i += 2) {
      if (cleanPedigreeName(horse.pedigree.gen3[i]) === cleanStallion) {
        return lang === 'es' ? 'Bisabuelo (Gen. 3)' : 'Great-grandsire (Gen. 3)';
      }
    }
    for (let i = 0; i < horse.pedigree.gen4.length; i += 2) {
      if (cleanPedigreeName(horse.pedigree.gen4[i]) === cleanStallion) {
        return lang === 'es'
          ? 'Tatarabuelo (Gen. 4)'
          : '2nd Great-grandsire (Gen. 4)';
      }
    }
  }

  return null;
}




