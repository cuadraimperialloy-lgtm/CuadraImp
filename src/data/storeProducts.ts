import type { StoreProduct } from '@/types/store';

export const STORE_PRODUCTS: StoreProduct[] = [
  {
    id: 'prod-montura-imperio-carmesi',
    slug: 'montura-charra-imperio-carmesi-oro',
    sku: 'CIL-MNT-001',
    category: 'monturas',
    availabilityType: 'ready_to_ship',
    stockCount: 1,
    leadTimeEs: 'Entrega inmediata · Despacho en 24–48 h',
    leadTimeEn: 'Ready to ship · Dispatches in 24–48 hrs',
    nameEs: 'Montura Charra de Gala "Imperio Carmesí & Oro"',
    nameEn: '"Imperio Carmesí & Gold" Gala Charro Saddle',
    subtitleEs:
      'Piel exótica grabada en carmesí profundo con herrajes dorados calados a mano y medallón con pedrería.',
    subtitleEn:
      'Deep crimson exotic-textured leather with hand-chased gold hardware and jeweled pommel medallion.',
    priceMxn: 68500,
    compareAtPriceMxn: 76000,
    badgeEs: 'Entrega inmediata · Pieza única',
    badgeEn: 'Ready to ship · One of a kind',
    descriptionEs:
      'Montura charra de gala confeccionada artesanalmente en Jalisco para exhibición, desfile y alta escuela. Combina cuero vacuno seleccionado con aplicaciones de piel textura pirarucú en rojo carmesí, cabeza y teja caladas en acabado oro envejecido, medallón central con pedrería engarzada a mano y sable de gala a juego. Equipada con arzón anatómico compatible con dorso ancho de caballo Frisón.',
    descriptionEn:
      'Handcrafted Jalisco gala charro saddle tailored for show, parade, and dressage presentation. Crafted in selected leather with crimson pirarucu-textured panels, antique-gold filigree pommel and cantle, hand-set jeweled medallion, and matching gala sword hilt. Built on an anatomical tree shaped for broad-backed Friesians.',
    highlightsEs: [
      'Arzón reforzado anatómico con apertura especial para caballo Frisón / barroco',
      'Herrajes metálicos calados en baño de oro con medallón de pedrería engarzada',
      'Incluye cabezada, pecho pretal, aciones, estribos calados y sable de gala a juego',
      'Acabado artesanal hecho en Jalisco · Lista para envío inmediato asegurado',
    ],
    highlightsEn: [
      'Reinforced anatomical tree engineered for broad Friesian / Baroque backs',
      'Hand-chased gold-finished filigree hardware with set crystal medallion',
      'Includes matching breastplate, stirrup leathers, filigree stirrups & gala sword hilt',
      'Artisanal Jalisco craftsmanship · Ready for immediate insured shipping',
    ],
    friesianFitNoteEs:
      'Los caballos Frisones KFPS poseen cruz amplia y espalda musculosa. Esta montura cuenta con fuste balanceado que distribuye el peso uniformemente sin presionar la cruz ni restringir el movimiento elevado del trote.',
    friesianFitNoteEn:
      'KFPS Friesian horses have broad withers and muscular backs. This saddle uses a balanced tree that distributes weight evenly without pinching the withers or restricting elevated trot action.',
    shippingNoteEs:
      'Envío asegurado sin costo en todo México (3–5 días hábiles en caja rígida protectora). Envíos internacionales a EE. UU. y Latinoamérica vía FedEx / DHL Express con rastreo.',
    shippingNoteEn:
      'Complimentary insured shipping across Mexico (3–5 business days in protective rigid crate). International shipping to the US & Latin America via FedEx / DHL Express.',
    careNoteEs:
      'Limpiar con paño de microfibra seco tras cada uso. Hidratar el cuero liso con bálsamo neutro cada 60 días y conservar en su funda de algodón lejos de humedad directa.',
    careNoteEn:
      'Wipe with a dry microfiber cloth after each ride. Condition smooth leather with neutral balm every 60 days and store in its cotton dust cover away from direct moisture.',
    coverImage: '/images/store/montura-imperio-carmesi/imperio-carmesi-1.jpg',
    hoverImage: '/images/store/montura-imperio-carmesi/imperio-carmesi-2.jpg',
    gallery: [
      {
        url: '/images/store/montura-imperio-carmesi/imperio-carmesi-1.jpg',
        altEs: 'Montura Charra Imperio Carmesí & Oro — perfil derecho completo',
        altEn: 'Imperio Carmesi & Gold Charro Saddle — full right profile',
        variantId: 'carmesi-oro',
      },
      {
        url: '/images/store/montura-imperio-carmesi/imperio-carmesi-2.jpg',
        altEs: 'Montura Charra Imperio Carmesí & Oro — vista izquierda con sable dorado',
        altEn: 'Imperio Carmesi & Gold Charro Saddle — left view with gold sword hilt',
        variantId: 'carmesi-oro',
      },
      {
        url: '/images/store/montura-imperio-carmesi/imperio-carmesi-3.jpg',
        altEs: 'Detalle del medallón central con pedrería en rojo, cristal y negro',
        altEn: 'Close-up of jeweled pommel medallion in crimson, crystal, and onyx',
        variantId: 'carmesi-oro',
      },
      {
        url: '/images/store/montura-imperio-carmesi/imperio-carmesi-4.jpg',
        altEs: 'Detalle de cabeza calada en acabado oro y textura pirarucú carmesí',
        altEn: 'Close-up of gold filigree horn and crimson pirarucu-textured leather',
        variantId: 'carmesi-oro',
      },
      {
        url: '/images/store/montura-imperio-carmesi/imperio-carmesi-5.jpg',
        altEs: 'Detalle de teja trasera calada en oro con medallón central',
        altEn: 'Close-up of gold filigree cantle with central medallion',
        variantId: 'carmesi-oro',
      },
    ],
    videoUrl: '/images/store/montura-imperio-carmesi/imperio-carmesi-video.mp4',
    variants: [
      {
        id: 'carmesi-oro',
        labelEs: 'Carmesí & Oro (Edición Gala)',
        labelEn: 'Crimson & Gold (Gala Edition)',
        swatchHex: '#A61C24',
        swatchSecondaryHex: '#C9A24D',
        imageUrl: '/images/store/montura-imperio-carmesi/imperio-carmesi-1.jpg',
        inStock: true,
      },
    ],
    seatSizes: ['15.5"'],
    treeFitOptions: [
      {
        id: 'frison-barroco',
        labelEs: 'Frisón / Barroco (Arzón ancho instalado)',
        labelEn: 'Friesian / Baroque (Wide tree installed)',
      },
    ],
    allowCustomMonogram: false,
    featuredOnHorses: true,
  },
  {
    id: 'prod-montura-soberana-ebano',
    slug: 'montura-charra-soberana-personalizada',
    sku: 'CIL-MNT-002',
    category: 'monturas',
    availabilityType: 'custom_order',
    stockCount: null,
    leadTimeEs: 'Personalizada sobre pedido · 3 a 5 semanas',
    leadTimeEn: 'Bespoke made-to-order · 3 to 5 weeks',
    nameEs: 'Montura Charra de Gala "Soberana" (Personalizable)',
    nameEn: '"Soberana" Bespoke Gala Charro Saddle',
    subtitleEs:
      'Hecha a la medida de tu caballo Frisón y jinete: elige combinación de piel, herraje en plata u oro, asiento y grabado de tu hierro.',
    subtitleEn:
      'Custom-built to your Friesian and rider specs: choose leather finish, silver or gold hardware, seat size, and custom ranch brand engraving.',
    priceMxn: 74900,
    compareAtPriceMxn: null,
    badgeEs: 'Personalizada · A tu medida',
    badgeEn: 'Bespoke · Made to order',
    descriptionEs:
      'Diseña tu montura charra de gala junto a nuestros maestros talabarteros en Jalisco. Disponible en cuatro combinaciones icónicas sobre cuero negro azabache que contrastan de manera espectacular con el pelaje del caballo Frisón: Negro & Carmesí en Plata, Negro Absoluto en Plata, Negro & Borgoña en Oro y Negro Absoluto en Oro. Ajustamos la apertura del arzón, la medida del asiento y podemos grabar el hierro de tu cuadra o iniciales en la teja y herrajes.',
    descriptionEn:
      'Design your gala charro saddle directly with our master saddlers in Jalisco. Available in four iconic combinations over jet-black leather crafted to elevate a Friesian’s coat: Black & Crimson Silver, Jet Black Silver, Black & Burgundy Gold, and Jet Black Gold. Tailored tree width, seat size, and optional ranch brand or initials engraving.',
    highlightsEs: [
      '4 combinaciones de piel exótica grabada y herraje calado (Plata Grecas u Oro Barroco)',
      'Fuste fabricado exactamente a la medida de tu ejemplar (Frisón, Español o Cuarto de Milla)',
      'Opción de grabar el hierro de tu rancho o iniciales en medallón y estribos',
      'Seguimiento fotográfico del taller paso a paso vía WhatsApp antes del envío',
    ],
    highlightsEn: [
      '4 exotic-textured leather & filigree hardware finishes (Silver Greek-Key or Baroque Gold)',
      'Tree custom-fitted to your horse’s conformation (Friesian, Spanish, or Quarter Horse)',
      'Optional engraving of your ranch brand or initials on medallion & stirrups',
      'Step-by-step workshop photo updates via WhatsApp prior to insured delivery',
    ],
    friesianFitNoteEs:
      'Al elegir el ajuste "Frisón / Barroco", construimos el fuste con apertura amplia en paletas y bastos acojinados de alta densidad, garantizando total comodidad en sesiones de baile, paseo y exhibición.',
    friesianFitNoteEn:
      'Selecting the "Friesian / Baroque" fit builds the tree with wide shoulder clearance and high-density padded panels for maximum comfort during dressage, trail, and show.',
    shippingNoteEs:
      'Tiempo de confección artesanal: 3 a 5 semanas. Envío asegurado gratuito a todo México y tarifa preferencial a EE. UU. y Latinoamérica. También disponible entrega personal en nuestra estancia en Jalisco.',
    shippingNoteEn:
      'Artisanal crafting lead time: 3 to 5 weeks. Free insured shipping within Mexico and preferential rates to the US & Latin America. Personal handover at our Jalisco stable is also available.',
    careNoteEs:
      'Incluye funda protectora bordada de Cuadra Imperial Loy y guía de mantenimiento para herrajes en plata/oro y pieles exóticas.',
    careNoteEn:
      'Includes embroidered Cuadra Imperial Loy dust cover and care guide for silver/gold hardware and exotic-textured leathers.',
    coverImage: '/images/store/montura-soberana-ebano/soberana-carmesi-plata-1.jpg',
    hoverImage: '/images/store/montura-soberana-ebano/soberana-negro-plata.jpg',
    gallery: [
      {
        url: '/images/store/montura-soberana-ebano/soberana-carmesi-plata-1.jpg',
        altEs: 'Montura Soberana en Negro & Carmesí con herrajes plateados de grecas',
        altEn: 'Soberana Saddle in Black & Crimson with silver Greek-key hardware',
        variantId: 'negro-carmesi-plata',
      },
      {
        url: '/images/store/montura-soberana-ebano/soberana-carmesi-plata-2.jpg',
        altEs: 'Montura Soberana Negro & Carmesí — perspectiva tres cuartos',
        altEn: 'Soberana Saddle Black & Crimson — three-quarter view',
        variantId: 'negro-carmesi-plata',
      },
      {
        url: '/images/store/montura-soberana-ebano/soberana-negro-plata.jpg',
        altEs: 'Montura Soberana en Negro Absoluto con herrajes en plata',
        altEn: 'Soberana Saddle in Jet Black with silver hardware',
        variantId: 'negro-plata',
      },
      {
        url: '/images/store/montura-soberana-ebano/soberana-borgona-oro.jpg',
        altEs: 'Montura Soberana en Negro & Borgoña con herrajes en oro calado',
        altEn: 'Soberana Saddle in Black & Burgundy with gold filigree hardware',
        variantId: 'negro-borgona-oro',
      },
      {
        url: '/images/store/montura-soberana-ebano/soberana-negro-oro.jpg',
        altEs: 'Montura Soberana en Negro Absoluto con herrajes en oro y pedrería',
        altEn: 'Soberana Saddle in Jet Black with gold and crystal hardware',
        variantId: 'negro-oro',
      },
    ],
    videoUrl: null,
    variants: [
      {
        id: 'negro-carmesi-plata',
        labelEs: 'Negro & Carmesí · Herraje Plata',
        labelEn: 'Black & Crimson · Silver Hardware',
        swatchHex: '#181816',
        swatchSecondaryHex: '#B31B24',
        imageUrl: '/images/store/montura-soberana-ebano/soberana-carmesi-plata-1.jpg',
        priceDeltaMxn: 0,
        inStock: true,
      },
      {
        id: 'negro-plata',
        labelEs: 'Negro Absoluto · Herraje Plata',
        labelEn: 'Jet Black · Silver Hardware',
        swatchHex: '#181816',
        swatchSecondaryHex: '#C5C7C9',
        imageUrl: '/images/store/montura-soberana-ebano/soberana-negro-plata.jpg',
        priceDeltaMxn: 0,
        inStock: true,
      },
      {
        id: 'negro-borgona-oro',
        labelEs: 'Negro & Borgoña · Herraje Oro',
        labelEn: 'Black & Burgundy · Gold Hardware',
        swatchHex: '#5C1622',
        swatchSecondaryHex: '#C9A24D',
        imageUrl: '/images/store/montura-soberana-ebano/soberana-borgona-oro.jpg',
        priceDeltaMxn: 3500,
        inStock: true,
      },
      {
        id: 'negro-oro',
        labelEs: 'Negro Absoluto · Herraje Oro',
        labelEn: 'Jet Black · Gold Hardware',
        swatchHex: '#181816',
        swatchSecondaryHex: '#D4B160',
        imageUrl: '/images/store/montura-soberana-ebano/soberana-negro-oro.jpg',
        priceDeltaMxn: 3500,
        inStock: true,
      },
    ],
    seatSizes: ['14.5"', '15"', '15.5"', '16"', '16.5"'],
    treeFitOptions: [
      {
        id: 'frison-barroco',
        labelEs: 'Frisón / Barroco (Arzón ancho)',
        labelEn: 'Friesian / Baroque (Wide tree)',
      },
      {
        id: 'espanol-azteca',
        labelEs: 'Español / Azteca (Arzón medio-ancho)',
        labelEn: 'Spanish / Azteca (Medium-wide tree)',
      },
      {
        id: 'cuarto-milla',
        labelEs: 'Cuarto de Milla (Arzón estándar)',
        labelEn: 'Quarter Horse (Standard tree)',
      },
    ],
    allowCustomMonogram: true,
    monogramFeeMxn: 2500,
    featuredOnHorses: true,
  },
];

export function getStoreProductBySlug(slug: string): StoreProduct | undefined {
  return STORE_PRODUCTS.find((p) => p.slug === slug);
}

export function formatMxn(amount: number, lang: 'es' | 'en' = 'es'): string {
  return `$${amount.toLocaleString(lang === 'es' ? 'es-MX' : 'en-US')} MXN`;
}
