import React from 'react';
import type { Metadata } from 'next';
import { StoreCatalogView } from '@/components/store/StoreCatalogView';
import { normalizeLocale } from '@/lib/i18n';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = normalizeLocale(rawLang);
  return {
    title:
      lang === 'es'
        ? 'Tienda de Accesorios y Talabartería · Cuadra Imperial Loy'
        : 'Equestrian Accessories & Saddlery Store · Cuadra Imperial Loy',
    description:
      lang === 'es'
        ? 'Monturas charras de gala listas para entrega inmediata y personalizadas para caballo Frisón. Pago protegido con Mercado Pago y PayPal.'
        : 'Ready-to-ship and bespoke gala charro saddles tailored for Friesian horses. Protected checkout with Mercado Pago & PayPal.',
    robots: { index: false, follow: false }, // Hidden preview until added to main menu
  };
}

export default function TiendaPage() {
  return <StoreCatalogView />;
}
