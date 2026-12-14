'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  CheckCircle2,
  CreditCard,
  Lock,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Truck,
} from 'lucide-react';
import { useGallery } from '@/context/GalleryContext';
import { useStoreCart } from '@/context/StoreCartContext';
import { formatMxn } from '@/data/storeProducts';
import { generateFolio } from '@/lib/utils';
import { WhatsAppIcon } from '@/components/ui/Primitives';

type PaymentMethod = 'mercadopago' | 'paypal' | 'spei';
type MpSubOption = 'card_msi' | 'mp_wallet' | 'oxxo';

interface CompletedOrder {
  folio: string;
  paymentMethod: PaymentMethod;
  mpSubOption: MpSubOption;
  installments: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  cityState: string;
  subtotalMxn: number;
  discountMxn: number;
  shippingMxn: number;
  totalMxn: number;
  itemsSummary: Array<{
    name: string;
    variant: string;
    seatSize: string;
    treeFit: string;
    monogram: string;
    quantity: number;
    lineTotalMxn: number;
  }>;
}

export function CheckoutView() {
  const searchParams = useSearchParams();
  const { lang, settings } = useGallery();
  const { items, subtotalMxn, clearCart } = useStoreCart();

  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>('mercadopago');
  const [mpSubOption, setMpSubOption] = useState<MpSubOption>('card_msi');
  const [installments, setInstallments] = useState<number>(12);

  // Customer & Shipping Form
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [stateRegion, setStateRegion] = useState('Jalisco');
  const [zip, setZip] = useState('');
  const [shippingOption, setShippingOption] = useState<'mexico_free' | 'intl_express' | 'pickup'>(
    'mexico_free'
  );
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState('');
  const [formError, setFormError] = useState('');

  // Payment Gateway Simulation Modal
  const [gatewayModal, setGatewayModal] = useState<'mercadopago' | 'paypal' | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<CompletedOrder | null>(null);

  useEffect(() => {
    const m = searchParams?.get('method');
    if (m === 'paypal' || m === 'mercadopago' || m === 'spei') {
      setPaymentMethod(m);
    }
  }, [searchParams]);

  const shippingMxn =
    shippingOption === 'intl_express' ? 4800 : 0;
  const discountMxn =
    appliedCoupon === 'IMPERIAL10' ? Math.round(subtotalMxn * 0.1) : 0;
  const totalMxn = Math.max(0, subtotalMxn - discountMxn + shippingMxn);

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (code === 'IMPERIAL10') {
      setAppliedCoupon('IMPERIAL10');
      setCouponError('');
    } else {
      setCouponError(
        lang === 'es'
          ? 'Cupón no válido. Prueba el código demo IMPERIAL10 (10% OFF).'
          : 'Invalid code. Try demo code IMPERIAL10 (10% OFF).'
      );
    }
  };

  const finalizeSimulatedOrder = (method: PaymentMethod) => {
    setIsProcessing(true);
    setTimeout(() => {
      const order: CompletedOrder = {
        folio: `ORD-${generateFolio().replace('CIL-', '')}`,
        paymentMethod: method,
        mpSubOption,
        installments,
        customerName: fullName.trim() || 'Cliente Demo',
        customerEmail: email.trim() || 'cliente@demo.com',
        customerPhone: phone.trim() || '+52 33 0000 0000',
        address:
          shippingOption === 'pickup'
            ? 'Entrega en Estancia Cuadra Imperial Loy (Zapotlanejo, Jal.)'
            : `${street.trim()}, CP ${zip.trim()}`,
        cityState:
          shippingOption === 'pickup'
            ? 'Zapotlanejo, Jalisco'
            : `${city.trim()}, ${stateRegion.trim()}`,
        subtotalMxn,
        discountMxn,
        shippingMxn,
        totalMxn,
        itemsSummary: items.map((i) => ({
          name: lang === 'es' ? i.nameEs : i.nameEn,
          variant: lang === 'es' ? i.variantLabelEs : i.variantLabelEn,
          seatSize: i.seatSize,
          treeFit: lang === 'es' ? i.treeFitLabelEs : i.treeFitLabelEn,
          monogram: i.customMonogram,
          quantity: i.quantity,
          lineTotalMxn: i.unitPriceMxn * i.quantity,
        })),
      };
      setIsProcessing(false);
      setGatewayModal(null);
      setCompletedOrder(order);
      clearCart();
    }, 1100);
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setFormError(
        lang === 'es'
          ? 'Completa tu nombre, correo y teléfono para continuar.'
          : 'Please complete your name, email, and phone to continue.'
      );
      return;
    }
    if (shippingOption !== 'pickup' && (!street.trim() || !city.trim() || !zip.trim())) {
      setFormError(
        lang === 'es'
          ? 'Completa tu dirección de envío (calle, ciudad y código postal).'
          : 'Please complete your shipping address (street, city, and ZIP).'
      );
      return;
    }
    setFormError('');

    if (paymentMethod === 'mercadopago' || paymentMethod === 'paypal') {
      setGatewayModal(paymentMethod);
    } else {
      finalizeSimulatedOrder('spei');
    }
  };

  // ORDER CONFIRMED STATE
  if (completedOrder) {
    const waText = encodeURIComponent(
      `Hola Cuadra Imperial Loy, acabo de completar mi pedido en tienda (Folio ${completedOrder.folio}):\n` +
        completedOrder.itemsSummary
          .map(
            (it) =>
              `- ${it.quantity}x ${it.name} (${it.variant}, Asiento ${it.seatSize}, ${it.treeFit}${it.monogram ? `, Grabado: ${it.monogram}` : ''})`
          )
          .join('\n') +
        `\nTotal: ${formatMxn(completedOrder.totalMxn, 'es')}\nCliente: ${completedOrder.customerName} (${completedOrder.cityState})`
    );
    const waUrl = `https://wa.me/${settings.officialWhatsApp}?text=${waText}`;

    return (
      <div className="bg-niebla text-tinta pt-28 pb-24">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="bg-arena rounded-3xl p-7 sm:p-10 border border-linea space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-polder text-champagne flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-niebla border border-bronce/40 text-[10.5px] uppercase tracking-[0.16em] text-bronce font-semibold">
                  {lang === 'es'
                    ? 'SIMULACIÓN DE PAGO APROBADA'
                    : 'PAYMENT SIMULATION APPROVED'}
                </span>
                <h1 className="font-display-split font-bold text-[34px] text-tinta uppercase leading-tight mt-1">
                  {lang === 'es' ? '¡Gracias por tu pedido!' : 'Thank you for your order!'}
                </h1>
                <p className="text-[14px] text-tinta-diluida tabular-specs mt-1">
                  {lang === 'es' ? 'Folio de pedido:' : 'Order reference:'}{' '}
                  <strong className="text-tinta">{completedOrder.folio}</strong> ·{' '}
                  {completedOrder.paymentMethod === 'mercadopago'
                    ? 'Mercado Pago (Simulación)'
                    : completedOrder.paymentMethod === 'paypal'
                      ? 'PayPal (Simulación)'
                      : 'Transferencia SPEI'}
                </p>
              </div>
            </div>

            {/* Order Items */}
            <div className="bg-niebla rounded-2xl border border-linea divide-y divide-linea">
              {completedOrder.itemsSummary.map((it, idx) => (
                <div key={idx} className="p-4 flex items-start justify-between gap-4">
                  <div className="text-[13.5px]">
                    <p className="font-semibold text-tinta">
                      {it.quantity} × {it.name}
                    </p>
                    <p className="text-[12px] text-tinta-diluida">
                      {it.variant} · {lang === 'es' ? 'Asiento' : 'Seat'} {it.seatSize} · {it.treeFit}
                    </p>
                    {it.monogram && (
                      <p className="text-[12px] text-bronce font-medium">
                        {lang === 'es' ? 'Grabado:' : 'Engraving:'} {it.monogram}
                      </p>
                    )}
                  </div>
                  <strong className="text-[14px] tabular-specs shrink-0">
                    {formatMxn(it.lineTotalMxn, lang)}
                  </strong>
                </div>
              ))}
              <div className="p-4 bg-arena/50 flex items-center justify-between text-[16px]">
                <span className="font-semibold text-tinta">Total</span>
                <strong className="text-[20px] font-bold text-tinta tabular-specs">
                  {formatMxn(completedOrder.totalMxn, lang)}
                </strong>
              </div>
            </div>

            <div className="text-[13.5px] text-tinta-diluida space-y-1">
              <p>
                <strong className="text-tinta">{lang === 'es' ? 'Cliente:' : 'Customer:'}</strong>{' '}
                {completedOrder.customerName} ({completedOrder.customerEmail} · {completedOrder.customerPhone})
              </p>
              <p>
                <strong className="text-tinta">{lang === 'es' ? 'Entrega:' : 'Delivery:'}</strong>{' '}
                {completedOrder.address}, {completedOrder.cityState}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 h-12 px-5 rounded-xl bg-polder text-niebla font-semibold text-[12px] uppercase tracking-[0.15em] inline-flex items-center justify-center gap-2 hover:opacity-95"
              >
                <WhatsAppIcon className="w-4 h-4 text-champagne" />
                <span>
                  {lang === 'es'
                    ? 'Confirmar especificaciones por WhatsApp'
                    : 'Confirm details via WhatsApp'}
                </span>
              </a>
              <Link
                href={`/${lang}/tienda`}
                className="h-12 px-5 rounded-xl bg-niebla border border-linea text-tinta font-semibold text-[12px] uppercase tracking-[0.15em] inline-flex items-center justify-center"
              >
                {lang === 'es' ? 'Volver a la tienda' : 'Back to store'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // EMPTY CART STATE
  if (items.length === 0) {
    return (
      <div className="bg-niebla text-tinta pt-28 pb-24">
        <div className="max-w-lg mx-auto px-4 text-center space-y-5">
          <ShoppingBag className="w-12 h-12 text-tinta-diluida/60 mx-auto stroke-[1.25]" />
          <h1 className="font-display-split font-bold text-[34px] uppercase text-tinta">
            {lang === 'es' ? 'Tu carrito está vacío' : 'Your cart is empty'}
          </h1>
          <p className="text-[15px] text-tinta-diluida">
            {lang === 'es'
              ? 'Agrega una montura o accesorio de nuestra talabartería para iniciar el checkout.'
              : 'Add a saddle or accessory from our saddlery to begin checkout.'}
          </p>
          <Link
            href={`/${lang}/tienda`}
            className="inline-flex items-center justify-center h-12 px-7 rounded-full bg-polder text-niebla text-[12px] uppercase tracking-[0.16em] font-semibold"
          >
            {lang === 'es' ? 'Ir a la tienda de accesorios' : 'Go to accessories store'}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-niebla text-tinta pt-24 pb-24">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Checkout Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-linea">
          <div>
            <Link
              href={`/${lang}/tienda`}
              className="text-[11.5px] uppercase tracking-[0.16em] text-tinta-diluida hover:text-tinta"
            >
              ← {lang === 'es' ? 'Seguir explorando la tienda' : 'Continue shopping'}
            </Link>
            <h1 className="font-display-split font-bold text-[34px] sm:text-[40px] text-tinta uppercase leading-none mt-1.5">
              {lang === 'es' ? 'Finalizar compra' : 'Checkout'}
            </h1>
          </div>
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-arena border border-bronce/40 text-[11px] uppercase tracking-[0.14em] text-bronce font-semibold">
            <Lock className="w-3.5 h-3.5" />
            <span>
              {lang === 'es'
                ? 'Checkout Estilo Shopify · Simulación MP & PayPal'
                : 'Shopify-Style Checkout · MP & PayPal Simulation'}
            </span>
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT COLUMN: Contact + Shipping + Payment */}
          <form
            onSubmit={handleCheckoutSubmit}
            className="lg:col-span-7 space-y-7"
            noValidate
          >
            {/* Express Checkout Banner */}
            <div className="bg-arena/70 border border-linea rounded-2xl p-5 space-y-3">
              <p className="text-[11px] uppercase tracking-[0.18em] text-tinta-diluida text-center font-semibold">
                {lang === 'es' ? 'PAGO RÁPIDO (SIMULACIÓN)' : 'EXPRESS CHECKOUT (SIMULATION)'}
              </p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setPaymentMethod('mercadopago');
                    setGatewayModal('mercadopago');
                  }}
                  className="h-11 rounded-xl bg-[#009EE3] hover:bg-[#008AC7] text-white font-bold text-[13px] transition-colors"
                >
                  Mercado Pago
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPaymentMethod('paypal');
                    setGatewayModal('paypal');
                  }}
                  className="h-11 rounded-xl bg-[#FFC439] hover:bg-[#F5B92C] text-[#003087] font-bold text-[13px] transition-colors"
                >
                  PayPal
                </button>
              </div>
            </div>

            {/* 1. Contact */}
            <section className="space-y-4">
              <h2 className="text-[15px] font-semibold uppercase tracking-[0.14em] text-tinta">
                1. {lang === 'es' ? 'Información de contacto' : 'Contact information'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={lang === 'es' ? 'Nombre completo *' : 'Full name *'}
                  className="h-11 px-3.5 rounded-xl bg-arena/50 border border-linea text-[14px] text-tinta outline-none focus:border-polder"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={lang === 'es' ? 'Correo electrónico *' : 'Email address *'}
                  className="h-11 px-3.5 rounded-xl bg-arena/50 border border-linea text-[14px] text-tinta outline-none focus:border-polder"
                />
              </div>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={
                  lang === 'es'
                    ? 'WhatsApp / Teléfono (para seguimiento del taller y envío) *'
                    : 'WhatsApp / Phone (for workshop & delivery updates) *'
                }
                className="w-full h-11 px-3.5 rounded-xl bg-arena/50 border border-linea text-[14px] text-tinta outline-none focus:border-polder tabular-specs"
              />
            </section>

            {/* 2. Delivery Method & Address */}
            <section className="space-y-4 pt-2 border-t border-linea">
              <h2 className="text-[15px] font-semibold uppercase tracking-[0.14em] text-tinta">
                2. {lang === 'es' ? 'Entrega y envío asegurado' : 'Delivery & insured shipping'}
              </h2>

              <div className="space-y-2.5">
                {[
                  {
                    id: 'mexico_free' as const,
                    label:
                      lang === 'es'
                        ? 'Envío asegurado a todo México (Caja rígida · 3–5 días)'
                        : 'Insured shipping within Mexico (Rigid crate · 3–5 days)',
                    price: lang === 'es' ? 'GRATIS' : 'FREE',
                  },
                  {
                    id: 'intl_express' as const,
                    label:
                      lang === 'es'
                        ? 'Envío internacional asegurado (EE. UU. y LatAm · DHL/FedEx)'
                        : 'International insured shipping (US & LatAm · DHL/FedEx)',
                    price: formatMxn(4800, lang),
                  },
                  {
                    id: 'pickup' as const,
                    label:
                      lang === 'es'
                        ? 'Entrega personal en Estancia Cuadra Imperial Loy (Zapotlanejo, Jal.)'
                        : 'Personal pickup at Cuadra Imperial Loy (Zapotlanejo, Jalisco)',
                    price: lang === 'es' ? 'GRATIS' : 'FREE',
                  },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex items-center justify-between gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                      shippingOption === opt.id
                        ? 'border-polder bg-arena'
                        : 'border-linea bg-niebla hover:bg-arena/40'
                    }`}
                  >
                    <div className="flex items-center gap-3 text-[13.5px]">
                      <input
                        type="radio"
                        name="shipping"
                        checked={shippingOption === opt.id}
                        onChange={() => setShippingOption(opt.id)}
                        className="accent-polder"
                      />
                      <span className="font-medium text-tinta">{opt.label}</span>
                    </div>
                    <strong className="text-[12.5px] uppercase tracking-[0.1em] text-bronce tabular-specs shrink-0">
                      {opt.price}
                    </strong>
                  </label>
                ))}
              </div>

              {shippingOption !== 'pickup' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                  <input
                    type="text"
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    placeholder={lang === 'es' ? 'Calle, número y colonia *' : 'Street address *'}
                    className="sm:col-span-2 h-11 px-3.5 rounded-xl bg-arena/50 border border-linea text-[14px] text-tinta outline-none focus:border-polder"
                  />
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder={lang === 'es' ? 'Ciudad / Municipio *' : 'City *'}
                    className="h-11 px-3.5 rounded-xl bg-arena/50 border border-linea text-[14px] text-tinta outline-none focus:border-polder"
                  />
                  <div className="grid grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      value={stateRegion}
                      onChange={(e) => setStateRegion(e.target.value)}
                      placeholder={lang === 'es' ? 'Estado *' : 'State *'}
                      className="h-11 px-3.5 rounded-xl bg-arena/50 border border-linea text-[14px] text-tinta outline-none focus:border-polder"
                    />
                    <input
                      type="text"
                      value={zip}
                      onChange={(e) => setZip(e.target.value)}
                      placeholder={lang === 'es' ? 'C.P. *' : 'ZIP *'}
                      className="h-11 px-3.5 rounded-xl bg-arena/50 border border-linea text-[14px] text-tinta outline-none focus:border-polder tabular-specs"
                    />
                  </div>
                </div>
              )}
            </section>

            {/* 3. Payment Method (Simulated Mercado Pago & PayPal) */}
            <section className="space-y-4 pt-2 border-t border-linea">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-[15px] font-semibold uppercase tracking-[0.14em] text-tinta">
                  3. {lang === 'es' ? 'Método de pago' : 'Payment method'}
                </h2>
                <span className="text-[11px] text-tinta-diluida">
                  {lang === 'es' ? 'Simulación sin cargo real' : 'Simulation — no real charge'}
                </span>
              </div>

              <div className="space-y-3">
                {/* MERCADO PAGO */}
                <div
                  className={`rounded-2xl border overflow-hidden transition-colors ${
                    paymentMethod === 'mercadopago'
                      ? 'border-[#009EE3] bg-arena/50'
                      : 'border-linea bg-niebla'
                  }`}
                >
                  <label className="flex items-center justify-between p-4 cursor-pointer">
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === 'mercadopago'}
                        onChange={() => setPaymentMethod('mercadopago')}
                        className="accent-[#009EE3]"
                      />
                      <div>
                        <span className="font-bold text-[14.5px] text-tinta">
                          Mercado Pago
                        </span>
                        <span className="ml-2 px-2 py-0.5 rounded bg-[#009EE3]/15 text-[#0077B3] text-[10.5px] font-semibold">
                          Hasta 12 MSI
                        </span>
                        <p className="text-[12px] text-tinta-diluida">
                          {lang === 'es'
                            ? 'Tarjetas de crédito/débito, saldo Mercado Pago o OXXO.'
                            : 'Credit/debit cards, Mercado Pago balance, or OXXO.'}
                        </p>
                      </div>
                    </div>
                    <CreditCard className="w-5 h-5 text-[#009EE3] shrink-0" />
                  </label>

                  {paymentMethod === 'mercadopago' && (
                    <div className="px-4 pb-4 pt-2 border-t border-linea space-y-3 bg-niebla/70">
                      <div className="flex flex-wrap gap-2">
                        {[
                          { id: 'card_msi' as const, label: 'Tarjeta (MSI)' },
                          { id: 'mp_wallet' as const, label: 'Cuenta Mercado Pago' },
                          { id: 'oxxo' as const, label: 'Efectivo / OXXO' },
                        ].map((sub) => (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() => setMpSubOption(sub.id)}
                            className={`px-3 py-1.5 rounded-lg text-[12px] font-medium border ${
                              mpSubOption === sub.id
                                ? 'border-[#009EE3] bg-[#009EE3] text-white'
                                : 'border-linea bg-niebla text-tinta'
                            }`}
                          >
                            {sub.label}
                          </button>
                        ))}
                      </div>

                      {mpSubOption === 'card_msi' && (
                        <div>
                          <label className="block text-[11px] uppercase tracking-[0.14em] text-tinta-diluida mb-1">
                            {lang === 'es' ? 'Mensualidades sin intereses' : 'Interest-free installments'}
                          </label>
                          <select
                            value={installments}
                            onChange={(e) => setInstallments(Number(e.target.value))}
                            className="w-full h-10 px-3 rounded-lg bg-niebla border border-linea text-[13px] tabular-specs"
                          >
                            {[1, 3, 6, 9, 12].map((m) => (
                              <option key={m} value={m}>
                                {m === 1
                                  ? `1 pago de ${formatMxn(totalMxn, lang)}`
                                  : `${m} MSI de ${formatMxn(Math.round(totalMxn / m), lang)}/mes`}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* PAYPAL */}
                <div
                  className={`rounded-2xl border overflow-hidden transition-colors ${
                    paymentMethod === 'paypal'
                      ? 'border-[#003087] bg-arena/50'
                      : 'border-linea bg-niebla'
                  }`}
                >
                  <label className="flex items-center justify-between p-4 cursor-pointer">
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === 'paypal'}
                        onChange={() => setPaymentMethod('paypal')}
                        className="accent-[#003087]"
                      />
                      <div>
                        <span className="font-bold text-[14.5px] text-[#003087]">
                          PayPal
                        </span>
                        <span className="ml-2 px-2 py-0.5 rounded bg-[#FFC439]/40 text-[#003087] text-[10.5px] font-semibold">
                          Protección al Comprador
                        </span>
                        <p className="text-[12px] text-tinta-diluida">
                          {lang === 'es'
                            ? 'Ideal para compras desde México, EE. UU. y el extranjero.'
                            : 'Ideal for purchases from Mexico, the US, and worldwide.'}
                        </p>
                      </div>
                    </div>
                    <ShieldCheck className="w-5 h-5 text-[#003087] shrink-0" />
                  </label>
                </div>

                {/* SPEI */}
                <label
                  className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-colors ${
                    paymentMethod === 'spei'
                      ? 'border-polder bg-arena/50'
                      : 'border-linea bg-niebla'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'spei'}
                      onChange={() => setPaymentMethod('spei')}
                      className="accent-polder"
                    />
                    <div>
                      <span className="font-semibold text-[14px] text-tinta">
                        {lang === 'es'
                          ? 'Transferencia SPEI / Confirmación en Estancia'
                          : 'SPEI Wire Transfer / Stable Confirmation'}
                      </span>
                      <p className="text-[12px] text-tinta-diluida">
                        {lang === 'es'
                          ? 'Genera tu orden de reserva y recibe datos bancarios oficiales.'
                          : 'Generate your order folio and receive official bank details.'}
                      </p>
                    </div>
                  </div>
                </label>
              </div>
            </section>

            {formError && (
              <p className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-[13px]">
                {formError}
              </p>
            )}

            <button
              type="submit"
              disabled={isProcessing}
              className="w-full h-13 py-3.5 rounded-xl bg-polder text-niebla hover:opacity-95 font-semibold text-[13px] uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 transition-opacity disabled:opacity-50"
            >
              <Lock className="w-4 h-4 text-champagne" />
              <span>
                {paymentMethod === 'mercadopago'
                  ? lang === 'es'
                    ? `Continuar con Mercado Pago · ${formatMxn(totalMxn, 'es')}`
                    : `Continue with Mercado Pago · ${formatMxn(totalMxn, 'en')}`
                  : paymentMethod === 'paypal'
                    ? lang === 'es'
                      ? `Continuar con PayPal · ${formatMxn(totalMxn, 'es')}`
                      : `Continue with PayPal · ${formatMxn(totalMxn, 'en')}`
                    : lang === 'es'
                      ? `Confirmar pedido · ${formatMxn(totalMxn, 'es')}`
                      : `Confirm order · ${formatMxn(totalMxn, 'en')}`}
              </span>
            </button>
          </form>

          {/* RIGHT COLUMN: Sticky Order Summary */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-arena rounded-3xl p-6 sm:p-7 border border-linea space-y-5">
            <h2 className="text-[13px] uppercase tracking-[0.18em] text-bronce font-semibold">
              {lang === 'es' ? 'RESUMEN DEL PEDIDO' : 'ORDER SUMMARY'}
            </h2>

            <div className="divide-y divide-linea">
              {items.map((item) => (
                <div key={item.lineId} className="py-3.5 first:pt-0 flex gap-3.5">
                  <div className="relative w-16 h-20 rounded-xl overflow-hidden bg-niebla border border-linea shrink-0">
                    <img
                      src={encodeURI(item.imageUrl)}
                      alt={lang === 'es' ? item.nameEs : item.nameEn}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-polder text-niebla text-[10px] font-bold flex items-center justify-center tabular-specs">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13.5px] font-semibold text-tinta leading-snug">
                      {lang === 'es' ? item.nameEs : item.nameEn}
                    </p>
                    <p className="text-[11.5px] text-tinta-diluida mt-0.5">
                      {lang === 'es' ? item.variantLabelEs : item.variantLabelEn} · {item.seatSize}
                    </p>
                    <p className="text-[11px] text-tinta-diluida">
                      {lang === 'es' ? item.treeFitLabelEs : item.treeFitLabelEn}
                    </p>
                    {item.customMonogram && (
                      <p className="text-[11px] text-bronce font-medium">
                        {lang === 'es' ? 'Grabado:' : 'Engraving:'} {item.customMonogram}
                      </p>
                    )}
                  </div>
                  <strong className="text-[13.5px] text-tinta tabular-specs shrink-0">
                    {formatMxn(item.unitPriceMxn * item.quantity, lang)}
                  </strong>
                </div>
              ))}
            </div>

            {/* Discount Code */}
            <div className="pt-4 border-t border-linea space-y-2">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-tinta-diluida absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder={
                      lang === 'es'
                        ? 'Código de descuento (ej. IMPERIAL10)'
                        : 'Discount code (e.g. IMPERIAL10)'
                    }
                    className="w-full h-10 pl-8 pr-3 rounded-xl bg-niebla border border-linea text-[13px] outline-none focus:border-polder"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="px-4 h-10 rounded-xl bg-polder text-niebla text-[11px] uppercase tracking-[0.14em] font-semibold"
                >
                  {lang === 'es' ? 'Aplicar' : 'Apply'}
                </button>
              </div>
              {couponError && (
                <p className="text-[11.5px] text-red-700">{couponError}</p>
              )}
              {appliedCoupon && (
                <p className="text-[12px] text-emerald-800 font-medium">
                  ✓ {lang === 'es' ? `Cupón ${appliedCoupon} aplicado (-10%)` : `Coupon ${appliedCoupon} applied (-10%)`}
                </p>
              )}
            </div>

            {/* Totals */}
            <div className="pt-4 border-t border-linea space-y-2 text-[14px]">
              <div className="flex justify-between text-tinta-diluida">
                <span>Subtotal</span>
                <span className="tabular-specs">{formatMxn(subtotalMxn, lang)}</span>
              </div>
              {discountMxn > 0 && (
                <div className="flex justify-between text-emerald-800">
                  <span>{lang === 'es' ? 'Descuento (IMPERIAL10)' : 'Discount (IMPERIAL10)'}</span>
                  <span className="tabular-specs">-{formatMxn(discountMxn, lang)}</span>
                </div>
              )}
              <div className="flex justify-between text-tinta-diluida">
                <span>{lang === 'es' ? 'Envío asegurado' : 'Insured shipping'}</span>
                <span className="tabular-specs">
                  {shippingMxn === 0
                    ? lang === 'es'
                      ? 'GRATIS'
                      : 'FREE'
                    : formatMxn(shippingMxn, lang)}
                </span>
              </div>
              <div className="pt-3 border-t border-linea flex items-baseline justify-between">
                <strong className="text-[16px] text-tinta">Total</strong>
                <strong className="text-[24px] font-bold text-tinta tabular-specs">
                  {formatMxn(totalMxn, lang)}
                </strong>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[12px] text-tinta-diluida bg-niebla/70 p-3 rounded-xl border border-linea">
              <Truck className="w-4 h-4 text-bronce shrink-0" />
              <span>
                {lang === 'es'
                  ? 'Solo accesorios ecuestres y talabartería. Compra protegida y envío asegurado.'
                  : 'Equestrian accessories & saddlery only. Protected purchase & insured shipping.'}
              </span>
            </div>
          </aside>
        </div>
      </div>

      {/* SIMULATED GATEWAY MODAL (MERCADO PAGO / PAYPAL) */}
      {gatewayModal && (
        <div
          className="fixed inset-0 z-50 bg-tinta/70 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md bg-white text-[#181816] rounded-2xl overflow-hidden shadow-2xl">
            <div
              className={`px-6 py-4 flex items-center justify-between ${
                gatewayModal === 'mercadopago'
                  ? 'bg-[#009EE3] text-white'
                  : 'bg-[#003087] text-white'
              }`}
            >
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] opacity-85">
                  {lang === 'es' ? 'PASARELA SIMULADA (MODO PRUEBA)' : 'SIMULATED GATEWAY (DEMO MODE)'}
                </p>
                <h3 className="text-[20px] font-bold">
                  {gatewayModal === 'mercadopago' ? 'Mercado Pago' : 'PayPal Checkout'}
                </h3>
              </div>
              <Lock className="w-5 h-5 opacity-90" />
            </div>

            <div className="p-6 space-y-4">
              <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 flex items-center justify-between">
                <div>
                  <p className="text-[12px] text-neutral-500">Cuadra Imperial Loy · Tienda</p>
                  <p className="text-[13px] font-medium">
                    {items.length}{' '}
                    {items.length === 1 ? 'accesorio ecuestre' : 'accesorios ecuestres'}
                  </p>
                </div>
                <strong className="text-[18px] font-bold tabular-specs">
                  {formatMxn(totalMxn, lang)}
                </strong>
              </div>

              {gatewayModal === 'mercadopago' ? (
                <div className="text-[13px] text-neutral-600 space-y-1.5">
                  <p>
                    <strong>Modalidad:</strong>{' '}
                    {mpSubOption === 'card_msi'
                      ? `Tarjeta de crédito (${installments === 1 ? '1 pago' : `${installments} MSI de ${formatMxn(Math.round(totalMxn / installments), lang)}`})`
                      : mpSubOption === 'mp_wallet'
                        ? 'Dinero disponible en cuenta Mercado Pago'
                        : 'Cupón de pago en efectivo OXXO'}
                  </p>
                  <p className="text-[12px] text-neutral-500">
                    Esta es una simulación interactiva del flujo de Mercado Pago Checkout Pro. No se realizará ningún cargo real.
                  </p>
                </div>
              ) : (
                <div className="text-[13px] text-neutral-600 space-y-1.5">
                  <p>
                    <strong>Cuenta PayPal Demo:</strong> comprador@cuadraimperialloy.com
                  </p>
                  <p className="text-[12px] text-neutral-500">
                    Esta es una simulación interactiva de PayPal Express Checkout con Protección al Comprador. No se realizará ningún cargo real.
                  </p>
                </div>
              )}

              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => setGatewayModal(null)}
                  className="flex-1 h-11 rounded-xl border border-neutral-300 text-neutral-700 font-semibold text-[13px]"
                >
                  {lang === 'es' ? 'Cancelar' : 'Cancel'}
                </button>
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => finalizeSimulatedOrder(gatewayModal)}
                  className={`flex-1 h-11 rounded-xl font-bold text-[13px] transition-opacity disabled:opacity-60 ${
                    gatewayModal === 'mercadopago'
                      ? 'bg-[#009EE3] text-white'
                      : 'bg-[#FFC439] text-[#003087]'
                  }`}
                >
                  {isProcessing
                    ? lang === 'es'
                      ? 'Autorizando...'
                      : 'Authorizing...'
                    : lang === 'es'
                      ? 'Aprobar pago (Demo)'
                      : 'Approve payment (Demo)'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
