'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingBag, Sparkles } from 'lucide-react';
import { formatMxn, STORE_PRODUCTS } from '@/data/storeProducts';
import { useGallery } from '@/context/GalleryContext';
import { useStoreCart } from '@/context/StoreCartContext';
import type { StoreProduct } from '@/types/store';

export function RelatedAccessoriesCarousel({
  horseName,
}: {
  horseName: string;
}) {
  const { lang } = useGallery();
  const { addItem } = useStoreCart();

  const products = STORE_PRODUCTS.filter((p) => p.featuredOnHorses);
  if (products.length === 0) return null;

  const handleQuickAdd = (product: StoreProduct) => {
    const defaultVariant = product.variants[0];
    const defaultTree = product.treeFitOptions[0];
    addItem({
      productId: product.id,
      slug: product.slug,
      sku: product.sku,
      nameEs: product.nameEs,
      nameEn: product.nameEn,
      imageUrl: defaultVariant?.imageUrl || product.coverImage,
      availabilityType: product.availabilityType,
      leadTimeEs: product.leadTimeEs,
      leadTimeEn: product.leadTimeEn,
      variantId: defaultVariant.id,
      variantLabelEs: defaultVariant.labelEs,
      variantLabelEn: defaultVariant.labelEn,
      seatSize: product.seatSizes[0] || '15.5"',
      treeFitLabelEs: defaultTree?.labelEs || 'Frisón / Barroco',
      treeFitLabelEn: defaultTree?.labelEn || 'Friesian / Baroque',
      customMonogram: '',
      unitPriceMxn: product.priceMxn,
      quantity: 1,
    });
  };

  return (
    <section className="mt-12 pt-10 border-t border-linea">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-bronce font-semibold mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {lang === 'es'
                ? 'TALABARTERÍA Y EQUIPO RECOMENDADO'
                : 'RECOMMENDED SADDLERY & TACK'}
            </span>
          </p>
          <h2 className="font-display-split font-bold text-[26px] sm:text-[32px] text-tinta uppercase leading-none">
            {lang === 'es'
              ? `Viste a ${horseName} con talabartería de gala`
              : `Dress ${horseName} with gala saddlery`}
          </h2>
          <p className="text-[14px] text-tinta-diluida mt-1.5">
            {lang === 'es'
              ? 'Monturas con arzón anatómico diseñado para dorso Frisón · Listas para envío o personalizadas a la medida.'
              : 'Saddles built on anatomical trees for Friesian backs · Ready to ship or custom-made to order.'}
          </p>
        </div>

        <Link
          href={`/${lang}/tienda`}
          className="text-[12px] uppercase tracking-[0.16em] text-polder font-semibold hover:underline"
        >
          {lang === 'es' ? 'Explorar tienda de accesorios →' : 'Explore accessories store →'}
        </Link>
      </div>

      {/* Horizontal Carousel on Mobile, Clean Multi-Column Grid on Desktop */}
      <div className="flex lg:grid lg:grid-cols-2 gap-5 overflow-x-auto pb-2 snap-x snap-mandatory -mx-4 px-4 lg:mx-0 lg:px-0">
        {products.map((product) => (
          <div
            key={product.id}
            className="min-w-[300px] sm:min-w-[380px] lg:min-w-0 snap-start bg-arena rounded-2xl p-4 sm:p-5 border border-linea flex flex-col sm:flex-row gap-4 items-stretch hover:shadow-sm transition-shadow"
          >
            <Link
              href={`/${lang}/tienda/${product.slug}`}
              className="relative w-full sm:w-44 aspect-[4/3] sm:aspect-square rounded-xl overflow-hidden bg-niebla shrink-0"
            >
              <img
                src={encodeURI(product.coverImage)}
                alt={lang === 'es' ? product.nameEs : product.nameEn}
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
              <span
                className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[9.5px] font-semibold uppercase tracking-[0.12em] ${
                  product.availabilityType === 'ready_to_ship'
                    ? 'bg-gradient-to-r from-[#E8CB7C] via-[#D4B160] to-[#B08532] text-[#181816]'
                    : 'bg-[#181816]/85 text-[#F4F2ED]'
                }`}
              >
                {product.availabilityType === 'ready_to_ship'
                  ? lang === 'es'
                    ? 'Entrega inmediata'
                    : 'Ready to ship'
                  : lang === 'es'
                    ? 'Personalizada'
                    : 'Bespoke'}
              </span>
            </Link>

            <div className="flex-1 flex flex-col justify-between min-w-0">
              <div>
                <Link href={`/${lang}/tienda/${product.slug}`}>
                  <h3 className="font-display-split font-bold text-[20px] sm:text-[22px] text-tinta uppercase leading-tight hover:text-polder transition-colors">
                    {lang === 'es' ? product.nameEs : product.nameEn}
                  </h3>
                </Link>
                <p className="text-[13px] text-tinta-diluida mt-1 line-clamp-2 leading-relaxed">
                  {lang === 'es' ? product.subtitleEs : product.subtitleEn}
                </p>
                <div className="mt-2 flex items-baseline gap-2">
                  <strong className="text-[18px] font-bold text-tinta tabular-specs">
                    {formatMxn(product.priceMxn, lang)}
                  </strong>
                  {product.compareAtPriceMxn && (
                    <span className="text-[12.5px] text-tinta-diluida line-through tabular-specs">
                      {formatMxn(product.compareAtPriceMxn, lang)}
                    </span>
                  )}
                </div>
              </div>

              <div className="pt-3 mt-3 border-t border-linea flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickAdd(product)}
                  className="flex-1 h-9 px-3 rounded-lg bg-polder text-niebla hover:opacity-95 text-[11px] font-semibold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-1.5 transition-opacity"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-champagne" />
                  <span>{lang === 'es' ? 'Agregar' : 'Add'}</span>
                </button>
                <Link
                  href={`/${lang}/tienda/${product.slug}`}
                  className="h-9 px-3.5 rounded-lg bg-niebla border border-linea text-tinta hover:border-tinta text-[11px] font-semibold uppercase tracking-[0.14em] inline-flex items-center justify-center"
                >
                  {product.availabilityType === 'custom_order'
                    ? lang === 'es'
                      ? 'Personalizar'
                      : 'Customize'
                    : lang === 'es'
                      ? 'Ver'
                      : 'View'}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
