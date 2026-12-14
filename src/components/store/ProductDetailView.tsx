'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Check,
  Lock,
  Minus,
  Play,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  X,
} from 'lucide-react';
import type { StoreProduct } from '@/types/store';
import { formatMxn, STORE_PRODUCTS } from '@/data/storeProducts';
import { useGallery } from '@/context/GalleryContext';
import { useStoreCart } from '@/context/StoreCartContext';
import { AccordionItem } from '@/components/ui/Primitives';

export function ProductDetailView({ product }: { product: StoreProduct }) {
  const router = useRouter();
  const { lang } = useGallery();
  const { addItem } = useStoreCart();

  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[0]?.id || ''
  );
  const [selectedSeatSize, setSelectedSeatSize] = useState(
    product.seatSizes[0] || '15.5"'
  );
  const [selectedTreeId, setSelectedTreeId] = useState(
    product.treeFitOptions[0]?.id || ''
  );
  const [customMonogram, setCustomMonogram] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ||
    product.variants[0];
  const activeTree =
    product.treeFitOptions.find((t) => t.id === selectedTreeId) ||
    product.treeFitOptions[0];

  const hasMonogram =
    product.allowCustomMonogram && customMonogram.trim().length > 0;
  const monogramFee = hasMonogram ? product.monogramFeeMxn || 0 : 0;
  const unitPriceMxn =
    product.priceMxn + (activeVariant?.priceDeltaMxn || 0) + monogramFee;

  const activePhoto = product.gallery[activeMediaIndex] || product.gallery[0];
  const otherProducts = STORE_PRODUCTS.filter((p) => p.id !== product.id);

  const handleSelectVariant = (variantId: string) => {
    setSelectedVariantId(variantId);
    setShowVideo(false);
    const matchingIdx = product.gallery.findIndex(
      (g) => g.variantId === variantId
    );
    if (matchingIdx >= 0) {
      setActiveMediaIndex(matchingIdx);
    }
  };

  const buildCartPayload = () => ({
    productId: product.id,
    slug: product.slug,
    sku: product.sku,
    nameEs: product.nameEs,
    nameEn: product.nameEn,
    imageUrl: activeVariant?.imageUrl || product.coverImage,
    availabilityType: product.availabilityType,
    leadTimeEs: product.leadTimeEs,
    leadTimeEn: product.leadTimeEn,
    variantId: activeVariant.id,
    variantLabelEs: activeVariant.labelEs,
    variantLabelEn: activeVariant.labelEn,
    seatSize: selectedSeatSize,
    treeFitLabelEs: activeTree?.labelEs || 'Frisón / Barroco',
    treeFitLabelEn: activeTree?.labelEn || 'Friesian / Baroque',
    customMonogram: hasMonogram ? customMonogram.trim() : '',
    unitPriceMxn,
    quantity,
  });

  const handleAddToCart = () => {
    addItem(buildCartPayload());
  };

  const handleBuyNow = (method?: 'mercadopago' | 'paypal') => {
    addItem(buildCartPayload());
    router.push(
      method
        ? `/${lang}/tienda/checkout?method=${method}`
        : `/${lang}/tienda/checkout`
    );
  };

  return (
    <div className="bg-niebla text-tinta pt-24 pb-24">
      {/* Breadcrumb */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-[11.5px] uppercase tracking-[0.16em] text-tinta-diluida"
        >
          <Link href={`/${lang}/tienda`} className="hover:text-tinta">
            ← {lang === 'es' ? 'Tienda de Accesorios' : 'Accessories Store'}
          </Link>
          <span>/</span>
          <span className="text-tinta font-medium truncate">
            {lang === 'es' ? product.nameEs : product.nameEn}
          </span>
        </nav>
      </div>

      {/* Main Shopify 2-Column PDP */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
          {/* LEFT: Gallery + Video */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-arena border border-linea">
              {showVideo && product.videoUrl ? (
                <video
                  src={encodeURI(product.videoUrl)}
                  poster={encodeURI(product.coverImage)}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-contain bg-black"
                />
              ) : (
                <img
                  src={encodeURI(activePhoto.url)}
                  alt={lang === 'es' ? activePhoto.altEs : activePhoto.altEn}
                  onClick={() => setLightboxUrl(activePhoto.url)}
                  className="w-full h-full object-contain bg-arena cursor-zoom-in"
                />
              )}

              <span
                className={`absolute top-4 left-4 px-3.5 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.14em] shadow-sm ${
                  product.availabilityType === 'ready_to_ship'
                    ? 'bg-gradient-to-r from-[#E8CB7C] via-[#D4B160] to-[#B08532] text-[#181816]'
                    : 'bg-[#181816]/85 text-[#F4F2ED] border border-[#C6B28A]/50'
                }`}
              >
                {lang === 'es' ? product.badgeEs : product.badgeEn}
              </span>
            </div>

            {/* Thumbnails Strip */}
            <div className="grid grid-cols-5 sm:grid-cols-6 gap-2.5">
              {product.gallery.map((media, idx) => (
                <button
                  key={media.url}
                  type="button"
                  onClick={() => {
                    setShowVideo(false);
                    setActiveMediaIndex(idx);
                  }}
                  className={`relative aspect-square rounded-xl overflow-hidden bg-arena border-2 transition-all ${
                    !showVideo && activeMediaIndex === idx
                      ? 'border-polder shadow-sm'
                      : 'border-linea hover:border-tinta/40 opacity-80 hover:opacity-100'
                  }`}
                >
                  <img
                    src={encodeURI(media.url)}
                    alt={lang === 'es' ? media.altEs : media.altEn}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}

              {product.videoUrl && (
                <button
                  type="button"
                  onClick={() => setShowVideo(true)}
                  className={`relative aspect-square rounded-xl overflow-hidden bg-polder border-2 flex flex-col items-center justify-center gap-1 text-niebla transition-all ${
                    showVideo
                      ? 'border-champagne'
                      : 'border-linea hover:border-tinta'
                  }`}
                >
                  <Play className="w-5 h-5 text-champagne fill-current" />
                  <span className="text-[9.5px] uppercase tracking-[0.14em] font-semibold">
                    Video
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* RIGHT: Sticky Shopify Buy Box */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            {/* Title & Price */}
            <div className="pb-5 border-b border-linea space-y-2.5">
              <p className="text-[11.5px] uppercase tracking-[0.16em] text-bronce font-semibold tabular-specs">
                {product.sku} ·{' '}
                {lang === 'es' ? product.leadTimeEs : product.leadTimeEn}
              </p>
              <h1 className="font-display-split font-bold text-[34px] xl:text-[40px] text-tinta uppercase leading-[1.02]">
                {lang === 'es' ? product.nameEs : product.nameEn}
              </h1>

              <div className="flex items-baseline gap-3 pt-1">
                <strong className="text-[28px] font-bold text-tinta tabular-specs">
                  {formatMxn(unitPriceMxn, lang)}
                </strong>
                {product.compareAtPriceMxn && (
                  <span className="text-[16px] text-tinta-diluida line-through tabular-specs">
                    {formatMxn(product.compareAtPriceMxn, lang)}
                  </span>
                )}
              </div>

              <p className="text-[12.5px] text-bronce font-medium">
                {lang === 'es'
                  ? `Hasta 12 MSI desde ${formatMxn(Math.round(unitPriceMxn / 12), 'es')}/mes · Envío asegurado GRATIS en México`
                  : `Up to 12 monthly payments from ${formatMxn(Math.round(unitPriceMxn / 12), 'en')}/mo · Free insured shipping in Mexico`}
              </p>
            </div>

            {/* Variant Selector */}
            <div className="space-y-4">
              <div>
                <label className="block text-[11.5px] uppercase tracking-[0.16em] text-tinta-diluida mb-2">
                  {lang === 'es' ? 'Acabado / Combinación' : 'Finish / Color'}:{' '}
                  <strong className="text-tinta">
                    {lang === 'es'
                      ? activeVariant.labelEs
                      : activeVariant.labelEn}
                  </strong>
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v) => {
                    const active = v.id === activeVariant.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => handleSelectVariant(v.id)}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-[12.5px] transition-all ${
                          active
                            ? 'border-polder bg-polder text-niebla font-semibold'
                            : 'border-linea bg-arena/60 text-tinta hover:border-tinta/50'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-white/40 shrink-0"
                          style={{
                            background: v.swatchSecondaryHex
                              ? `linear-gradient(135deg, ${v.swatchHex} 50%, ${v.swatchSecondaryHex} 50%)`
                              : v.swatchHex,
                          }}
                        />
                        <span>{lang === 'es' ? v.labelEs : v.labelEn}</span>
                        {v.priceDeltaMxn ? (
                          <span className="text-[11px] opacity-80 tabular-specs">
                            +{formatMxn(v.priceDeltaMxn, lang)}
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Seat Size */}
              <div>
                <label className="block text-[11.5px] uppercase tracking-[0.16em] text-tinta-diluida mb-2">
                  {lang === 'es' ? 'Medida de asiento' : 'Seat size'}
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.seatSizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSeatSize(size)}
                      className={`px-4 h-10 rounded-xl border text-[13px] tabular-specs font-semibold transition-colors ${
                        selectedSeatSize === size
                          ? 'border-polder bg-polder text-niebla'
                          : 'border-linea bg-arena/60 text-tinta hover:border-tinta'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Horse Tree Fit */}
              <div>
                <label className="block text-[11.5px] uppercase tracking-[0.16em] text-tinta-diluida mb-2">
                  {lang === 'es'
                    ? 'Ajuste de fuste / tipo de caballo'
                    : 'Tree fit / horse conformation'}
                </label>
                <select
                  value={selectedTreeId}
                  onChange={(e) => setSelectedTreeId(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-arena/60 border border-linea text-[13.5px] text-tinta focus:border-polder outline-none"
                >
                  {product.treeFitOptions.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {lang === 'es' ? opt.labelEs : opt.labelEn}
                    </option>
                  ))}
                </select>
              </div>

              {/* Optional Custom Monogram for Bespoke Orders */}
              {product.allowCustomMonogram && (
                <div className="bg-arena/70 border border-linea rounded-xl p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <label className="text-[11.5px] uppercase tracking-[0.15em] text-bronce font-semibold flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>
                        {lang === 'es'
                          ? 'Grabado de hierro o iniciales (opcional)'
                          : 'Ranch brand or initials engraving (optional)'}
                      </span>
                    </label>
                    {product.monogramFeeMxn ? (
                      <span className="text-[11px] font-semibold text-tinta tabular-specs">
                        +{formatMxn(product.monogramFeeMxn, lang)}
                      </span>
                    ) : null}
                  </div>
                  <input
                    type="text"
                    maxLength={40}
                    value={customMonogram}
                    onChange={(e) => setCustomMonogram(e.target.value)}
                    placeholder={
                      lang === 'es'
                        ? 'Ej. Iniciales "C.M." o nombre de tu rancho'
                        : 'E.g. Initials "C.M." or ranch name'
                    }
                    className="w-full h-10 px-3 rounded-lg bg-niebla border border-linea text-[13.5px] text-tinta outline-none focus:border-polder"
                  />
                </div>
              )}

              {/* Quantity + Primary Shopify CTAs */}
              <div className="pt-1 space-y-2.5">
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center border border-linea rounded-xl bg-arena/70 h-12">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-10 h-full flex items-center justify-center text-tinta"
                      aria-label="-"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-9 text-center font-semibold text-[14px] tabular-specs">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setQuantity((q) =>
                          product.stockCount
                            ? Math.min(product.stockCount, q + 1)
                            : q + 1
                        )
                      }
                      className="w-10 h-full flex items-center justify-center text-tinta"
                      aria-label="+"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="flex-1 h-12 px-6 rounded-xl bg-polder text-niebla hover:opacity-95 font-semibold text-[12.5px] uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 transition-opacity"
                  >
                    <ShoppingBag className="w-4 h-4 text-champagne" />
                    <span>
                      {lang === 'es' ? 'Agregar al carrito' : 'Add to cart'}
                    </span>
                  </button>
                </div>

                {/* Shopify Express Pay Buttons */}
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleBuyNow('mercadopago')}
                    className="h-11 rounded-xl bg-[#009EE3] hover:bg-[#008AC7] text-white text-[12.5px] font-bold tracking-wide transition-colors"
                  >
                    {lang === 'es' ? 'Pagar con Mercado Pago' : 'Pay with Mercado Pago'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleBuyNow('paypal')}
                    className="h-11 rounded-xl bg-[#FFC439] hover:bg-[#F5B92C] text-[#003087] text-[12.5px] font-bold tracking-wide transition-colors"
                  >
                    {lang === 'es' ? 'Pagar con PayPal' : 'Pay with PayPal'}
                  </button>
                </div>

                <div className="flex items-center justify-center gap-4 pt-1 text-[11.5px] text-tinta-diluida">
                  <span className="inline-flex items-center gap-1">
                    <Lock className="w-3.5 h-3.5 text-bronce" />
                    {lang === 'es' ? 'Checkout seguro (Demo)' : 'Secure checkout (Demo)'}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-bronce" />
                    {lang === 'es' ? 'Envío asegurado' : 'Insured shipping'}
                  </span>
                </div>
              </div>
            </div>

            {/* Description & Highlights */}
            <div className="pt-5 border-t border-linea space-y-4">
              <p className="text-[15px] text-tinta/90 leading-relaxed">
                {lang === 'es' ? product.descriptionEs : product.descriptionEn}
              </p>
              <ul className="space-y-2">
                {(lang === 'es'
                  ? product.highlightsEs
                  : product.highlightsEn
                ).map((hl, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-[13.5px] text-tinta"
                  >
                    <Check className="w-4 h-4 text-bronce shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Shopify Detail Accordions */}
            <div className="border-t border-linea">
              <AccordionItem
                title={
                  lang === 'es'
                    ? 'Ajuste especial para caballo Frisón'
                    : 'Special fit for Friesian horses'
                }
                defaultOpen
              >
                <p className="text-[14px] text-tinta/90 leading-relaxed">
                  {lang === 'es'
                    ? product.friesianFitNoteEs
                    : product.friesianFitNoteEn}
                </p>
              </AccordionItem>
              <AccordionItem
                title={
                  lang === 'es'
                    ? 'Envíos y tiempos de entrega'
                    : 'Shipping & lead times'
                }
              >
                <p className="text-[14px] text-tinta/90 leading-relaxed">
                  {lang === 'es'
                    ? product.shippingNoteEs
                    : product.shippingNoteEn}
                </p>
              </AccordionItem>
              <AccordionItem
                title={
                  lang === 'es'
                    ? 'Cuidados y garantía artesanal'
                    : 'Care & craftsmanship guarantee'
                }
              >
                <p className="text-[14px] text-tinta/90 leading-relaxed">
                  {lang === 'es' ? product.careNoteEs : product.careNoteEn}
                </p>
              </AccordionItem>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        {otherProducts.length > 0 && (
          <div className="mt-16 pt-12 border-t border-linea">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-bronce font-semibold">
                  {lang === 'es' ? 'TAMBIÉN TE PUEDE INTERESAR' : 'YOU MAY ALSO LIKE'}
                </p>
                <h2 className="font-display-split font-bold text-[28px] text-tinta uppercase mt-1">
                  {lang === 'es'
                    ? 'Más de nuestra talabartería'
                    : 'More from our saddlery'}
                </h2>
              </div>
              <Link
                href={`/${lang}/tienda`}
                className="text-[12px] uppercase tracking-[0.16em] text-polder font-semibold hover:underline"
              >
                {lang === 'es' ? 'Ver toda la tienda →' : 'View full store →'}
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {otherProducts.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/${lang}/tienda/${rel.slug}`}
                  className="group bg-arena rounded-2xl p-4 flex items-center gap-4 border border-linea hover:shadow-sm transition-shadow"
                >
                  <div className="w-28 aspect-[4/3] rounded-xl overflow-hidden bg-niebla shrink-0">
                    <img
                      src={encodeURI(rel.coverImage)}
                      alt={lang === 'es' ? rel.nameEs : rel.nameEn}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] uppercase tracking-[0.14em] text-bronce font-semibold">
                      {lang === 'es' ? rel.badgeEs : rel.badgeEn}
                    </span>
                    <h3 className="font-semibold text-[16px] text-tinta leading-snug mt-0.5">
                      {lang === 'es' ? rel.nameEs : rel.nameEn}
                    </h3>
                    <p className="text-[15px] font-bold text-tinta tabular-specs mt-1">
                      {formatMxn(rel.priceMxn, lang)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Photo Lightbox */}
      {lightboxUrl && (
        <div
          onClick={() => setLightboxUrl(null)}
          className="fixed inset-0 z-50 bg-tinta/90 flex items-center justify-center p-4 cursor-zoom-out"
        >
          <button
            type="button"
            onClick={() => setLightboxUrl(null)}
            className="absolute top-6 right-6 p-2.5 rounded-full bg-niebla/15 text-niebla"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={encodeURI(lightboxUrl)}
            alt={lang === 'es' ? product.nameEs : product.nameEn}
            className="max-w-full max-h-[88vh] object-contain rounded-xl"
          />
        </div>
      )}
    </div>
  );
}
