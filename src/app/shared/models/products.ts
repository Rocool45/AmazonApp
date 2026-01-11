
export interface IAmazonProduct {
  _id: string;
  title: string;
  seller_name: string;
  brand: string;
  description: string;

  initial_price: number;
  final_price: number;
  currency: string;
  discount: string;

  availability: string;
  is_available: boolean;

  rating: number;
  reviews_count: number;
  answered_questions: number;

  asin: string;
  parent_asin: string | null;

  buybox_seller: string;
  number_of_sellers: number;
  seller_id: string;
  seller_url: string;

  categories: string[];
  root_bs_category: string;
  bs_category: string;
  bs_rank: number;

  images_count: number;
  image_url: string;
  images: string[];

  video: boolean;
  video_count: number;
  videos: string[];

  item_weight: string;
  product_dimensions: string;
  model_number: string;
  manufacturer: string;
  department: string;
  country_of_origin: string;
  date_first_available: string;

  features: string[];
  top_review: string;
  customer_says: string;

  bought_past_month: number;
  amazon_choice: boolean;
  plus_content: boolean;
  sponsored: boolean;

  domain: string;
  url: string;
  store_url: string;

  variations: IProductVariation[];
  delivery: string[];
  subcategory_rank: ISubCategoryRank[];
  buybox_prices: IBuyboxPrices;
  prices_breakdown: IPricesBreakdown;
  product_details: IProductDetail[];
  other_sellers_prices: IOtherSellerPrice[];
}

export interface IProductVariation {
  asin: string;
  color: string;
  size: string;
  name: string;
  price: number;
  currency: string;
  image: string;
  unit_price: number | null;
}

export interface IBuyboxPrices {
  discount: string;
  final_price: number;
  initial_price: number;
  unit_price: number | null;
  sns_price: {
    base_price: number;
    tiered_price: number;
  };
}

export interface ISubCategoryRank {
  subcategory_name: string;
  subcategory_rank: number;
}
export interface IProductDetail {
  type: string;
  value: string;
}
export interface IOtherSellerPrice {
  seller_name: string;
  seller_rating: number;
  seller_url: string;
  price: number;
  price_per_unit: number | null;
  num_of_ratings: number;
  delivery: string;
  ships_from: string;
  unit: string | null;
}

export interface IPricesBreakdown {
  deal_type: string | null;
  list_price: number;
  typical_price: number | null;
}
