export type ProductAvailabilityType = 'ready_to_ship' | 'custom_order';

export type ProductCategory = 'monturas' | 'frenos_cabezadas' | 'accesorios';

export interface ProductVariant {
  id: string;
  labelEs: string;
  labelEn: string;
  swatchHex: string;
  swatchSecondaryHex?: string;
  imageUrl: string;
  priceDeltaMxn?: number;
  inStock?: boolean;
}

export interface ProductMedia {
  url: string;
  altEs: string;
  altEn: string;
  variantId?: string;
}

export interface StoreProduct {
  id: string;
  slug: string;
  sku: string;
  category: ProductCategory;
  availabilityType: ProductAvailabilityType;
  stockCount: number | null; // null for made-to-order
  leadTimeEs: string;
  leadTimeEn: string;
  nameEs: string;
  nameEn: string;
  subtitleEs: string;
  subtitleEn: string;
  priceMxn: number;
  compareAtPriceMxn?: number | null;
  badgeEs?: string;
  badgeEn?: string;
  descriptionEs: string;
  descriptionEn: string;
  highlightsEs: string[];
  highlightsEn: string[];
  friesianFitNoteEs: string;
  friesianFitNoteEn: string;
  shippingNoteEs: string;
  shippingNoteEn: string;
  careNoteEs: string;
  careNoteEn: string;
  coverImage: string;
  hoverImage: string;
  gallery: ProductMedia[];
  videoUrl?: string | null;
  variants: ProductVariant[];
  seatSizes: string[];
  treeFitOptions: Array<{ id: string; labelEs: string; labelEn: string }>;
  allowCustomMonogram: boolean;
  monogramFeeMxn?: number;
  featuredOnHorses: boolean;
}

export interface CartItem {
  lineId: string;
  productId: string;
  slug: string;
  sku: string;
  nameEs: string;
  nameEn: string;
  imageUrl: string;
  availabilityType: ProductAvailabilityType;
  leadTimeEs: string;
  leadTimeEn: string;
  variantId: string;
  variantLabelEs: string;
  variantLabelEn: string;
  seatSize: string;
  treeFitLabelEs: string;
  treeFitLabelEn: string;
  customMonogram: string;
  unitPriceMxn: number;
  quantity: number;
}
