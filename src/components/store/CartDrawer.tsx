'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Lock,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { useGallery } from '@/context/GalleryContext';
import { useStoreCart } from '@/context/StoreCartContext';
import { formatMxn } from '@/data/storeProducts';

export function CartDrawer() {
  const pathname = usePathname();
  const router = useRouter();
  const { lang } = useGallery();
  const {
    items,
    totalItems,
    subtotalMxn,
    isCartOpen,
    openCart,
    closeCart,
    updateQuantity,
    removeItem,
  } = useStoreCart();

  const isStoreRoute = pathname?.includes('/tienda');
  const isCheckoutRoute = pathname?.includes('/tienda/checkout');
  const showFloatingCartBtn = !isCheckoutRoute && (isStoreRoute || totalItems > 0);

  return (
    <>
      {/* Subtle Shopify-style Floating Cart Pill (only on /tienda or when cart has items) */}
      {showFloatingCartBtn && !isCartOpen && (
        <button
          type="button"
          onClick={openCart}
          aria-label={lang === 'es' ? 'Abrir carrito' : 'Open cart'}
          className="fixed bottom-6 right-5 z-40 inline-flex items-center gap-2.5 px-5 h-12 rounded-full bg-polder text-niebla border border-[#C6B28A]/50 shadow-xl hover:opacity-95 transition-all"
        >
          <ShoppingBag className="w-4 h-4 text-champagne" />
          <span className="text-[11.5px] uppercase tracking-[0.16em] font-semibold">
            {lang === 'es' ? 'Carrito' : 'Cart'}
          </span>
          <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-[#D4B160] text-[#181816] text-[11px] font-bold tabular-specs">
            {totalItems}
          </span>
        </button>
      )}

      {/* Slide-out Shopify Cart Drawer */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 bg-tinta/45 backdrop-blur-[2px] flex justify-end"
          role="dialog"
          aria-modal="true"
          onClick={closeCart}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[440px] bg-niebla h-full flex flex-col justify-between shadow-2xl border-l border-linea"
          >
            {/* Header */}
            <div className="px-6 py-5 bg-polder text-niebla flex items-center justify-between border-b border-[#C6B28A]/30">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-4.5 h-4.5 text-champagne" />
                <h2 className="font-display-split font-bold text-[22px] uppercase tracking-tight leading-none">
                  {lang === 'es' ? 'Tu Carrito' : 'Your Cart'}{' '}
                  <span className="text-champagne font-normal text-[15px] tabular-specs">
                    ({totalItems})
                  </span>
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label={lang === 'es' ? 'Cerrar' : 'Close'}
                className="p-1.5 text-niebla/80 hover:text-niebla"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Insured Shipping Bar */}
            <div className="px-6 py-2.5 bg-arena border-b border-linea flex items-center gap-2 text-[12px] text-tinta">
              <Truck className="w-4 h-4 text-bronce shrink-0" />
              <span>
                {lang === 'es'
                  ? 'Envío asegurado GRATIS en todo México incluido en tu pedido.'
                  : 'Complimentary insured shipping across Mexico included.'}
              </span>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {items.length === 0 ? (
                <div className="py-16 text-center space-y-4">
                  <ShoppingBag className="w-10 h-10 text-tinta-diluida/50 mx-auto stroke-[1.25]" />
                  <p className="text-[15px] text-tinta-diluida">
                    {lang === 'es'
                      ? 'Tu carrito de accesorios está vacío.'
                      : 'Your accessories cart is empty.'}
                  </p>
                  <Link
                    href={`/${lang}/tienda`}
                    onClick={closeCart}
                    className="inline-flex items-center justify-center px-5 h-11 rounded-full bg-polder text-niebla text-[11.5px] uppercase tracking-[0.16em] font-semibold"
                  >
                    {lang === 'es' ? 'Explorar talabartería' : 'Explore saddlery'}
                  </Link>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.lineId}
                    className="flex gap-3.5 pb-4 border-b border-linea last:border-b-0"
                  >
                    <Link
                      href={`/${lang}/tienda/${item.slug}`}
                      onClick={closeCart}
                      className="w-20 h-24 rounded-xl overflow-hidden bg-arena border border-linea shrink-0"
                    >
                      <img
                        src={encodeURI(item.imageUrl)}
                        alt={lang === 'es' ? item.nameEs : item.nameEn}
                        className="w-full h-full object-cover"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/${lang}/tienda/${item.slug}`}
                            onClick={closeCart}
                            className="text-[14px] font-semibold text-tinta leading-snug hover:underline"
                          >
                            {lang === 'es' ? item.nameEs : item.nameEn}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeItem(item.lineId)}
                            aria-label={lang === 'es' ? 'Quitar' : 'Remove'}
                            className="text-tinta-diluida hover:text-tinta p-0.5 shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <p className="text-[12px] text-tinta-diluida mt-0.5">
                          {lang === 'es' ? item.variantLabelEs : item.variantLabelEn} ·{' '}
                          {lang === 'es' ? 'Asiento' : 'Seat'} {item.seatSize}
                        </p>
                        <p className="text-[11.5px] text-tinta-diluida">
                          {lang === 'es' ? item.treeFitLabelEs : item.treeFitLabelEn}
                        </p>
                        {item.customMonogram && (
                          <p className="text-[11.5px] text-bronce font-medium mt-0.5">
                            {lang === 'es' ? 'Grabado' : 'Engraving'}: {item.customMonogram}
                          </p>
                        )}
                        <span className="inline-block mt-1 text-[10px] uppercase tracking-[0.12em] text-bronce font-semibold">
                          {lang === 'es' ? item.leadTimeEs : item.leadTimeEn}
                        </span>
                      </div>

                      <div className="flex items-center justify-between mt-2.5">
                        <div className="inline-flex items-center border border-linea rounded-lg bg-arena/60">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.lineId, item.quantity - 1)
                            }
                            className="w-7 h-7 flex items-center justify-center text-tinta hover:bg-arena"
                            aria-label="-"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-[12.5px] font-semibold tabular-specs">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.lineId, item.quantity + 1)
                            }
                            className="w-7 h-7 flex items-center justify-center text-tinta hover:bg-arena"
                            aria-label="+"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <strong className="text-[14px] font-semibold text-tinta tabular-specs">
                          {formatMxn(item.unitPriceMxn * item.quantity, lang)}
                        </strong>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer / Checkout Actions */}
            {items.length > 0 && (
              <div className="px-6 py-5 bg-arena/80 border-t border-linea space-y-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-[12px] uppercase tracking-[0.16em] text-tinta-diluida">
                    {lang === 'es' ? 'Subtotal estimado' : 'Estimated subtotal'}
                  </span>
                  <strong className="text-[20px] font-bold text-tinta tabular-specs">
                    {formatMxn(subtotalMxn, lang)}
                  </strong>
                </div>
                <p className="text-[11.5px] text-tinta-diluida">
                  {lang === 'es'
                    ? 'Hasta 12 meses sin intereses simulados con Mercado Pago o PayPal en el checkout.'
                    : 'Up to 12 interest-free installments simulated with Mercado Pago or PayPal at checkout.'}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    closeCart();
                    router.push(`/${lang}/tienda/checkout`);
                  }}
                  className="w-full h-12 rounded-xl bg-polder text-niebla hover:opacity-95 font-semibold text-[12.5px] uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 transition-opacity"
                >
                  <Lock className="w-3.5 h-3.5 text-champagne" />
                  <span>
                    {lang === 'es' ? 'Finalizar compra' : 'Proceed to checkout'}
                  </span>
                </button>

                {/* Express Checkout Shortcuts */}
                <div className="grid grid-cols-2 gap-2 pt-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      closeCart();
                      router.push(`/${lang}/tienda/checkout?method=mercadopago`);
                    }}
                    className="h-10 rounded-lg bg-[#009EE3] hover:bg-[#008AC7] text-white text-[12px] font-bold tracking-wide transition-colors"
                  >
                    Mercado Pago
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      closeCart();
                      router.push(`/${lang}/tienda/checkout?method=paypal`);
                    }}
                    className="h-10 rounded-lg bg-[#FFC439] hover:bg-[#F5B92C] text-[#003087] text-[12px] font-bold tracking-wide transition-colors"
                  >
                    PayPal
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
