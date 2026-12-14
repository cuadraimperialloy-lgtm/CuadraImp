import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { CheckoutView } from '@/components/store/CheckoutView';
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
        ? 'Checkout · Tienda Cuadra Imperial Loy'
        : 'Checkout · Cuadra Imperial Loy Store',
    robots: { index: false, follow: false },
  };
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-niebla min-h-screen pt-32 text-center text-tinta-diluida">
          Cargando checkout...
        </div>
      }
    >
      <CheckoutView />
    </Suspense>
  );
}
