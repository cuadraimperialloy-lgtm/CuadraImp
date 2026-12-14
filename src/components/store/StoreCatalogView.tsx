'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
} from 'lucide-react';
import { useGallery } from '@/context/GalleryContext';
import { useStoreCart } from '@/context/StoreCartContext';
import { formatMxn, STORE_PRODUCTS } from '@/data/storeProducts';
import type { ProductAvailabilityType, StoreProduct } from '@/types/store';
import { Eyebrow, SplitHeading } from '@/components/ui/Primitives';
import { Reveal } from '@/components/ui/MotionPrimitives';

function StoreProductCard({
  product,
  lang,
}: {
  product: StoreProduct;
  lang: 'es' | 'en';
}) {
  const { addItem } = useStoreCart();
  const [hovered, setHovered] = useState(false);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);

  const activeVariant = product.variants[selectedVariantIdx] || product.variants[0];
  const displayPrice = product.priceMxn + (activeVariant?.priceDeltaMxn || 0);
  const displayImage = activeVariant?.imageUrl || product.coverImage;
  const href = `/${lang}/tienda/${product.slug}`;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultTree = product.treeFitOptions[0];
    addItem({
      productId: product.id,
      slug: product.slug,
      sku: product.sku,
      nameEs: product.nameEs,
      nameEn: product.nameEn,
      imageUrl: displayImage,
      availabilityType: product.availabilityType,
      leadTimeEs: product.leadTimeEs,
      leadTimeEn: product.leadTimeEn,
      variantId: activeVariant.id,
      variantLabelEs: activeVariant.labelEs,
      variantLabelEn: activeVariant.labelEn,
      seatSize: product.seatSizes[0] || '15.5"',
      treeFitLabelEs: defaultTree?.labelEs || 'Frisón / Barroco',
      treeFitLabelEn: defaultTree?.labelEn || 'Friesian / Baroque',
      customMonogram: '',
      unitPriceMxn: displayPrice,
      quantity: 1,
    });
  };

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group bg-arena rounded-2xl p-4 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-md border border-linea/70"
    >
      <div>
        {/* Image Frame */}
        <Link
          href={href}
          className="relative block w-full aspect-[4/3] rounded-xl overflow-hidden bg-niebla"
        >
          <img
            src={encodeURI(displayImage)}
            alt={lang === 'es' ? product.nameEs : product.nameEn}
            className={`w-full h-full object-cover transition-all duration-700 ${
              hovered && product.hoverImage && selectedVariantIdx === 0
                ? 'opacity-0'
                : 'opacity-100 group-hover:scale-[1.03]'
            }`}
          />
          {product.hoverImage && selectedVariantIdx === 0 && (
            <img
              src={encodeURI(product.hoverImage)}
              alt={lang === 'es' ? product.nameEs : product.nameEn}
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${
                hovered ? 'opacity-100 scale-100' : 'opacity-0'
              }`}
            />
          )}

          {/* Availability Pill */}
          <span
            className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[10.5px] font-semibold uppercase tracking-[0.14em] shadow-sm ${
              product.availabilityType === 'ready_to_ship'
                ? 'bg-gradient-to-r from-[#E8CB7C] via-[#D4B160] to-[#B08532] text-[#181816]'
                : 'bg-[#181816]/85 backdrop-blur-md text-[#F4F2ED] border border-[#C6B28A]/50'
            }`}
          >
            {lang === 'es' ? product.badgeEs : product.badgeEn}
          </span>
        </Link>

        {/* Details */}
        <div className="pt-5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] uppercase tracking-[0.16em] text-bronce font-semibold tabular-specs">
              {product.sku} ·{' '}
              {product.availabilityType === 'ready_to_ship'
                ? lang === 'es'
                  ? 'LISTA PARA ENVÍO'
                  : 'IN STOCK'
                : lang === 'es'
                  ? 'PERSONALIZADA'
                  : 'BESPOKE'}
            </span>
            {product.videoUrl && (
              <span className="text-[10.5px] uppercase tracking-[0.14em] text-tinta-diluida">
                {lang === 'es' ? 'Con video' : 'Video included'}
              </span>
            )}
          </div>

          <Link href={href} className="block">
            <h2 className="font-display-split font-bold text-[26px] sm:text-[28px] text-tinta uppercase leading-[1.05] group-hover:text-polder transition-colors">
              {lang === 'es' ? product.nameEs : product.nameEn}
            </h2>
          </Link>

          <p className="text-[14px] text-tinta-diluida leading-relaxed">
            {lang === 'es' ? product.subtitleEs : product.subtitleEn}
          </p>

          {/* Interactive Variant Swatches */}
          {product.variants.length > 1 && (
            <div className="pt-1 flex items-center gap-2">
              <span className="text-[11px] uppercase tracking-[0.14em] text-tinta-diluida">
                {lang === 'es' ? 'Acabados:' : 'Finishes:'}
              </span>
              <div className="flex items-center gap-1.5">
                {product.variants.map((v, idx) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVariantIdx(idx)}
                    title={lang === 'es' ? v.labelEs : v.labelEn}
                    className={`w-6 h-6 rounded-full p-0.5 border-2 transition-transform ${
                      selectedVariantIdx === idx
                        ? 'border-tinta scale-110'
                        : 'border-linea hover:scale-105'
                    }`}
                  >
                    <span
                      className="block w-full h-full rounded-full"
                      style={{
                        background: v.swatchSecondaryHex
                          ? `linear-gradient(135deg, ${v.swatchHex} 50%, ${v.swatchSecondaryHex} 50%)`
                          : v.swatchHex,
                      }}
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Price */}
          <div className="pt-1 flex items-baseline gap-2.5">
            <strong className="text-[22px] font-bold text-tinta tabular-specs">
              {formatMxn(displayPrice, lang)}
            </strong>
            {product.compareAtPriceMxn && (
              <span className="text-[14px] text-tinta-diluida line-through tabular-specs">
                {formatMxn(product.compareAtPriceMxn, lang)}
              </span>
            )}
          </div>
          <p className="text-[12px] text-bronce font-medium">
            {lang === 'es'
              ? `Hasta 12 MSI desde ${formatMxn(Math.round(displayPrice / 12), 'es')}/mes con Mercado Pago`
              : `Up to 12 monthly payments from ${formatMxn(Math.round(displayPrice / 12), 'en')}/mo`}
          </p>
        </div>
      </div>

      {/* Shopify Action Bar */}
      <div className="pt-5 mt-5 border-t border-linea grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={handleQuickAdd}
          className="h-11 px-4 rounded-xl bg-polder text-niebla hover:opacity-95 text-[11.5px] font-semibold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 transition-opacity"
        >
          <ShoppingBag className="w-3.5 h-3.5 text-champagne shrink-0" />
          <span>{lang === 'es' ? 'Agregar' : 'Add to cart'}</span>
        </button>

        <Link
          href={href}
          className="h-11 px-4 rounded-xl bg-niebla border border-tinta/25 text-tinta hover:border-tinta text-[11.5px] font-semibold uppercase tracking-[0.14em] inline-flex items-center justify-center transition-colors"
        >
          {product.availabilityType === 'custom_order'
            ? lang === 'es'
              ? 'Personalizar →'
              : 'Customize →'
            : lang === 'es'
              ? 'Ver detalle →'
              : 'View details →'}
        </Link>
      </div>
    </article>
  );
}

export function StoreCatalogView() {
  const { lang } = useGallery();
  const { totalItems, openCart } = useStoreCart();
  const [availabilityFilter, setAvailabilityFilter] = useState<
    'all' | ProductAvailabilityType
  >('all');

  const filteredProducts = useMemo(() => {
    if (availabilityFilter === 'all') return STORE_PRODUCTS;
    return STORE_PRODUCTS.filter(
      (p) => p.availabilityType === availabilityFilter
    );
  }, [availabilityFilter]);

  return (
    <div className="bg-niebla text-tinta pb-24">
      {/* Luxury Storefront Hero */}
      <section className="relative bg-polder text-niebla pt-28 pb-14 mb-10 overflow-hidden">
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C6B28A]/50 to-transparent pointer-events-none" />
        <div className="gallery-container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <Reveal className="max-w-2xl">
              <Eyebrow className="!text-champagne mb-3">
                {lang === 'es'
                  ? 'TIENDA OFICIAL DE ACCESORIOS · TALABARTERÍA DE GALA'
                  : 'OFFICIAL ACCESSORIES STORE · GALA SADDLERY'}
              </Eyebrow>
              <SplitHeading
                as="h1"
                size="hero"
                strong={lang === 'es' ? 'TALABARTERÍA' : 'EQUESTRIAN'}
                light={lang === 'es' ? 'IMPERIAL' : 'BOUTIQUE'}
                className="!text-niebla"
              />
              <p className="mt-4 text-[16.5px] text-niebla/80 leading-relaxed">
                {lang === 'es'
                  ? 'Monturas charras de gala y accesorios ecuestres diseñados especialmente para el dorso y presencia del caballo Frisón. Piezas listas para entrega inmediata y creaciones personalizadas a tu medida.'
                  : 'Gala charro saddles and equestrian accessories crafted specifically for the conformation and presence of Friesian horses. Ready-to-ship pieces and bespoke made-to-order creations.'}
              </p>
            </Reveal>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={openCart}
                className="inline-flex items-center gap-2.5 h-12 px-6 rounded-full bg-niebla text-polder font-semibold text-[12px] uppercase tracking-[0.16em] hover:bg-champagne hover:text-tinta transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  {lang === 'es' ? 'Ver carrito' : 'View cart'} ({totalItems})
                </span>
              </button>
              <Link
                href={`/${lang}/ejemplares`}
                className="inline-flex items-center h-12 px-5 rounded-full border border-[#C6B28A]/45 text-niebla text-[11.5px] uppercase tracking-[0.16em] font-semibold hover:bg-white/10 transition-colors"
              >
                {lang === 'es' ? '← Ver ejemplares KFPS' : '← View KFPS horses'}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="gallery-container">
        {/* Trust & Policy Clarity Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-9">
          {[
            {
              icon: Sparkles,
              title:
                lang === 'es'
                  ? 'Solo accesorios y talabartería'
                  : 'Accessories & saddlery only',
              sub:
                lang === 'es'
                  ? 'Compra online exclusiva para equipo ecuestre'
                  : 'Online checkout exclusively for equestrian tack',
            },
            {
              icon: CheckCircle2,
              title:
                lang === 'es'
                  ? 'Ajuste anatómico Frisón'
                  : 'Anatomical Friesian fit',
              sub:
                lang === 'es'
                  ? 'Arzón ancho diseñado para cruz barroca'
                  : 'Wide tree engineered for Baroque withers',
            },
            {
              icon: Truck,
              title:
                lang === 'es' ? 'Envío asegurado gratis' : 'Free insured shipping',
              sub:
                lang === 'es'
                  ? 'Caja protectora a todo México y envíos a EE. UU.'
                  : 'Rigid crate across Mexico & US delivery',
            },
            {
              icon: ShieldCheck,
              title:
                lang === 'es' ? 'Mercado Pago y PayPal' : 'Mercado Pago & PayPal',
              sub:
                lang === 'es'
                  ? 'Checkout protegido · Simulación activa'
                  : 'Protected checkout · Simulation enabled',
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-arena/70 border border-linea rounded-2xl p-4 flex items-start gap-3"
            >
              <item.icon className="w-5 h-5 text-bronce shrink-0 mt-0.5" />
              <div>
                <p className="text-[13px] font-semibold text-tinta leading-tight">
                  {item.title}
                </p>
                <p className="text-[12px] text-tinta-diluida mt-0.5 leading-snug">
                  {item.sub}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Availability Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-linea">
          <div className="flex flex-wrap items-center gap-2">
            {[
              {
                id: 'all' as const,
                label: lang === 'es' ? 'Toda la colección' : 'All items',
              },
              {
                id: 'ready_to_ship' as const,
                label: lang === 'es' ? 'Entrega inmediata' : 'Ready to ship',
              },
              {
                id: 'custom_order' as const,
                label:
                  lang === 'es'
                    ? 'Personalizadas sobre pedido'
                    : 'Bespoke made-to-order',
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setAvailabilityFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-[11.5px] uppercase tracking-[0.15em] font-semibold transition-colors ${
                  availabilityFilter === tab.id
                    ? 'bg-polder text-niebla'
                    : 'bg-arena text-tinta-diluida hover:text-tinta'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <span className="text-[12px] uppercase tracking-[0.16em] text-tinta-diluida tabular-specs">
            {filteredProducts.length}{' '}
            {filteredProducts.length === 1
              ? lang === 'es'
                ? 'producto'
                : 'product'
              : lang === 'es'
                ? 'productos'
                : 'products'}
          </span>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProducts.map((product) => (
            <StoreProductCard key={product.id} product={product} lang={lang} />
          ))}
        </div>
      </div>
    </div>
  );
}
