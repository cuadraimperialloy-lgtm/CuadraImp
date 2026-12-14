import { readDatabase } from '@/lib/db';
import {
  calculateHorseAge,
  cleanPedigreeName,
  formatHorseStatus,
  isSoldHorseHiddenFromPublicSite,
} from '@/lib/utils';
import type { AdminHorse } from '@/types';

const SITE_URL = 'https://www.cuadraimperialloy.com';

const COMPLIANCE_NOTICE =
  'Aviso informativo: esta ficha corresponde exclusivamente a la presentación editorial y solicitud de cita privada sin compromiso en Cuadra Imperial Loy. El importe simbólico del catálogo es únicamente requisito técnico de plataforma y no constituye precio comercial, cotización ni oferta vinculante.';

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildEditorialTitle(horse: AdminHorse): string {
  const cleanSire = cleanPedigreeName(horse.sire);
  const cleanDamsire = cleanPedigreeName(horse.damsire);
  const cross =
    cleanSire && cleanDamsire
      ? `${cleanSire} × ${cleanDamsire}`
      : cleanSire || '';

  if (horse.status === 'sold') {
    return cross
      ? `Vendido · ${horse.name} · ${cross}`
      : `Vendido · ${horse.name} · Cuadra Imperial Loy`;
  }

  if (horse.status === 'reserved') {
    return cross
      ? `Apartado · ${horse.name} · ${cross}`
      : `Apartado · ${horse.name} · Expediente KFPS`;
  }

  if (horse.type === 'stud') {
    return cross
      ? `Semental KFPS · ${horse.name} (${cross})`
      : `Semental KFPS · ${horse.name} · Cuadra Imperial Loy`;
  }

  return cross
    ? `Presentación Privada · ${horse.name} (${cross})`
    : `Presentación Privada · ${horse.name} · Expediente KFPS`;
}

function buildEditorialDescription(horse: AdminHorse, whatsappDisplay: string): string {
  const cleanSire = cleanPedigreeName(horse.sire);
  const cleanDamsire = cleanPedigreeName(horse.damsire);
  const ageStr = calculateHorseAge(horse.birthDate, 'es') || '';

  const pedigreeParts: string[] = [];
  if (cleanSire && cleanDamsire) {
    pedigreeParts.push(
      `Linaje KFPS: ${cleanSire} × ${cleanDamsire} (Padre: ${cleanSire} · Abuelo materno: ${cleanDamsire}).`
    );
  } else if (cleanSire) {
    pedigreeParts.push(`Linaje KFPS: Padre ${cleanSire}.`);
  }

  const specBits: string[] = [];
  if (horse.registrationNumber) specBits.push(`Registro KFPS #${horse.registrationNumber}`);
  if (horse.fullPaper) specBits.push('Full Paper');
  if (horse.awards && horse.awards.length > 0) specBits.push(horse.awards.join(' · '));
  if (ageStr) specBits.push(`Edad: ${ageStr}`);
  if (horse.heightM) specBits.push(`Alzada: ${horse.heightM.toFixed(2)} m`);
  const specsLine = specBits.length > 0 ? `${specBits.join(' · ')}.` : '';

  const pedigree4GenNote = horse.pedigree
    ? 'Cuenta con árbol genealógico verificado de 4 generaciones y video de presentación en pista.'
    : 'Cuenta con expediente verificado y presentación en pista.';

  if (horse.status === 'sold') {
    return [
      `VENDIDO · ${horse.name} ya forma parte de una nueva cuadra.`,
      ...pedigreeParts,
      specsLine,
      `Explora la selección vigente de Cuadra Imperial Loy y agenda una presentación privada a puerta cerrada en Zapotlanejo o La Barca, Jalisco vía WhatsApp oficial (${whatsappDisplay}).`,
      COMPLIANCE_NOTICE,
    ]
      .filter(Boolean)
      .join(' ');
  }

  if (horse.status === 'reserved') {
    return [
      `APARTADO · ${horse.name} se encuentra actualmente reservado.`,
      ...pedigreeParts,
      specsLine,
      `Escríbenos vía WhatsApp oficial (${whatsappDisplay}) para conocer ejemplares con linaje KFPS similar y agendar una visita privada en Zapotlanejo o La Barca, Jalisco.`,
      COMPLIANCE_NOTICE,
    ]
      .filter(Boolean)
      .join(' ');
  }

  if (horse.type === 'stud') {
    return [
      `Conoce en presentación privada a ${horse.name}, semental KFPS de Cuadra Imperial Loy.`,
      ...pedigreeParts,
      specsLine,
      pedigree4GenNote,
      `Solicita su ficha genealógica completa, videos en movimiento y asesoría personalizada vía WhatsApp oficial (${whatsappDisplay}). Visitas únicamente con cita previa en Zapotlanejo y La Barca, Jalisco.`,
      COMPLIANCE_NOTICE,
    ]
      .filter(Boolean)
      .join(' ');
  }

  return [
    `Descubre a ${horse.name} en presentación privada a puerta cerrada en Cuadra Imperial Loy (Zapotlanejo y La Barca, Jalisco).`,
    ...pedigreeParts,
    specsLine,
    pedigree4GenNote,
    `Solicita su expediente genealógico KFPS, videos en movimiento y agenda tu visita privada sin compromiso vía WhatsApp oficial (${whatsappDisplay}).`,
    COMPLIANCE_NOTICE,
  ]
    .filter(Boolean)
    .join(' ');
}

export function generateMetaCatalogXml(): string {
  const db = readDatabase();
  const whatsappDisplay = db.settings?.officialWhatsAppDisplay || '+52 33 1702 6066';

  // Include all horses with cover photo that are published OR sold (even past 30 days
  // so Meta Commerce Manager explicitly keeps them marked as Sold / out of stock).
  const horses = db.horses
    .filter(
      (h) =>
        Boolean(h.coverPhoto) &&
        h.status !== 'draft' &&
        h.status !== 'archived' &&
        (h.published || h.status === 'sold')
    )
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const itemsXml = horses
    .map((horse: AdminHorse) => {
      const statusLabel =
        horse.type === 'stud'
          ? 'Semental KFPS'
          : formatHorseStatus(horse.status, 'es');

      // Meta Commerce availability: only available / en_route are 'in stock';
      // sold & reserved are 'out of stock' so FB/IG Marketplace marks them Sold/Unavailable.
      const availability =
        horse.status === 'available' || horse.status === 'en_route'
          ? 'in stock'
          : 'out of stock';

      // Symbolic catalog amount required by Meta XML schema (explicitly clarified in PROFECO notice)
      const priceFormatted = '1.00 MXN';

      const horseTitle = buildEditorialTitle(horse);
      const fullDescription = buildEditorialDescription(horse, whatsappDisplay);

      const coverPhotoUrl = horse.coverPhoto.startsWith('http')
        ? horse.coverPhoto
        : `${SITE_URL}${encodeURI(horse.coverPhoto)}`;

      const additionalImages = (horse.gallery || [])
        .map((img) => img.url)
        .filter((url) => url && url !== horse.coverPhoto)
        .slice(0, 10)
        .map((url) => {
          const abs = url.startsWith('http') ? url : `${SITE_URL}${encodeURI(url)}`;
          return `      <g:additional_image_link>${escapeXml(abs)}</g:additional_image_link>`;
        })
        .join('\n');

      // If a sold horse is past 30 days and auto-hidden from its public detail slug,
      // route to /es/ejemplares so Meta's link crawler never hits a 404.
      const isHiddenExpiredSold = isSoldHorseHiddenFromPublicSite(horse);
      const horseUrl = isHiddenExpiredSold
        ? `${SITE_URL}/es/ejemplares`
        : `${SITE_URL}/es/ejemplares/${encodeURIComponent(horse.slug)}`;

      const productType =
        horse.type === 'stud'
          ? 'Experiencias Ecuestres > Asesoría de Linaje y Sementales KFPS'
          : 'Experiencias Ecuestres > Presentación Privada y Genealogía KFPS';

      const cleanSire = cleanPedigreeName(horse.sire);

      return `    <item>
      <g:id>${escapeXml(horse.code || horse.id)}</g:id>
      <g:title><![CDATA[${horseTitle}]]></g:title>
      <g:description><![CDATA[${fullDescription}]]></g:description>
      <g:link>${escapeXml(horseUrl)}</g:link>
      <g:image_link>${escapeXml(coverPhotoUrl)}</g:image_link>
${additionalImages ? `${additionalImages}\n` : ''}      <g:brand>Cuadra Imperial Loy</g:brand>
      <g:condition>new</g:condition>
      <g:availability>${availability}</g:availability>
      <g:price>${priceFormatted}</g:price>
      <g:product_type><![CDATA[${productType}]]></g:product_type>
      <g:custom_label_0>${escapeXml(horse.status)}</g:custom_label_0>
      <g:custom_label_1>${escapeXml(horse.origin || 'Holanda')}</g:custom_label_1>
      <g:custom_label_2><![CDATA[${cleanSire}]]></g:custom_label_2>
      <g:custom_label_3>Zapotlanejo y La Barca, Jalisco</g:custom_label_3>
      <g:custom_label_4><![CDATA[${statusLabel}]]></g:custom_label_4>
    </item>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:g="http://base.google.com/ns/1.0" version="2.0">
  <channel>
    <title>Cuadra Imperial Loy · Presentaciones Privadas y Genealogía KFPS</title>
    <link>${SITE_URL}</link>
    <description>Catálogo editorial de presentaciones privadas en pista y expedientes genealógicos KFPS de Cuadra Imperial Loy en Zapotlanejo y La Barca, Jalisco.</description>
${itemsXml}
  </channel>
</rss>`;
}
