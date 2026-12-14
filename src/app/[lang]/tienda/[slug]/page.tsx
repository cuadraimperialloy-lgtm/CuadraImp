import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getStoreProductBySlug, STORE_PRODUCTS } from '@/data/storeProducts';
import { normalizeLocale } from '@/lib/i18n';
import { ProductDetailView } from '@/components/store/ProductDetailView';

export function generateStaticParams() {
  return ['es', 'en'].flatMap((lang) =>
    STORE_PRODUCTS.map((p) => ({ lang, slug: p.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang: rawLang, slug } = await params;
  const lang = normalizeLocale(rawLang);
  const product = getStoreProductBySlug(slug);
  if (!product) return {};

  return {
    title: `${lang === 'es' ? product.nameEs : product.nameEn} | Cuadra Imperial Loy`,
    description: lang === 'es' ? product.subtitleEs : product.subtitleEn,
    robots: { index: false, follow: false },
  };
}

export default async function TiendaProductPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { slug } = await params;
  const product = getStoreProductBySlug(slug);
  if (!product) {
    notFound();
  }
  return <ProductDetailView product={product} />;
}
