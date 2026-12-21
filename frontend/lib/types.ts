export type PosterSize = "A4" | "A3" | "A2" | "A1";
export type PosterOrientation = "Portrait" | "Landscape";
export type PosterFinish = "Matte" | "Glossy";
export type PosterFrame = "Without frame" | "Black" | "White" | "Wooden";

export type CategorySlug =
  | "anime"
  | "movies"
  | "football-legends"
  | "cars"
  | "music"
  | "minimalist"
  | "typography"
  | "abstract-art"
  | "vintage"
  | "gaming";

export interface Category {
  slug: CategorySlug;
  name: string;
  tagline: string;
  image: string;
  featured?: boolean;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  verified: boolean;
}

export interface PosterProduct {
  id: string;
  slug: string;
  title: string;
  category: CategorySlug;
  categoryName: string;
  baseSalePrice: number;
  baseRegularPrice: number;
  image: string;
  secondaryImage: string;
  sizes: PosterSize[];
  soldOutSizes?: PosterSize[];
  orientations: PosterOrientation[];
  finishes: PosterFinish[];
  frames: PosterFrame[];
  inStock: boolean;
  stockCount: number;
  rating: number;
  reviewCount: number;
  description: string;
  paperSpec: string;
  isBestseller?: boolean;
  isClearance?: boolean;
  isNewDrop?: boolean;
  tags: string[];
  reviews: ProductReview[];
}

export interface AddonProduct {
  id: string;
  slug: string;
  title: string;
  price: number;
  regularPrice: number;
  image: string;
  inStock: boolean;
}

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  title: string;
  image: string;
  size: PosterSize;
  orientation: PosterOrientation;
  finish: PosterFinish;
  frame: PosterFrame;
  unitPrice: number;
  quantity: number;
}

export interface DiscountCode {
  code: string;
  percent: number;
  label: string;
}

export interface CheckoutSessionPayload {
  store: "DEE:WARS";
  currency: "INR";
  items: Array<{
    productId: string;
    title: string;
    variant: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
  }>;
  subtotal: number;
  discountCode: string | null;
  discountAmount: number;
  shippingFee: number;
  total: number;
  orderNote: string;
  createdAt: string;
}
