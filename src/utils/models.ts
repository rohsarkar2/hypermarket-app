/* eslint-disable @typescript-eslint/no-explicit-any */
export interface User {
  id: string;
  external_id: string;
  name: string;
  username: string;
  email: string;
  display_pic_url: string;
  transaction: any | null;
  is_seller: boolean;
  is_moderator: boolean;
  headline: string;
  bio: string;
  wallet_address: string;
  discord_id: string;
  discord_username: string;
  telegram_id: number;
  telegram_username: string;
  twitter_id: string;
  code: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  products: any | null;
  orders: any | null;
  seller_analytics: any | null;
  affiliate_analytics: any | null;
  is_seller_registered: boolean;
  privy_user_id: string;
  onboarded: boolean;
  header_image_url: string;
}

export interface ProductInterface {
  id: string;
  name: string;
  description: string;
  thumbnail_url: string;
  thumbnails: {
    id: number;
    url: string;
    is_default?: boolean;
    position: number;
  }[];
  slug: string;
  status: string;
  filename: string;
  file_type: string;
  file_size: number;
  file_checksum: string;
  price: number;
  compare_price: string;
  telegram_channels: TelegramChannelsInterface[];
  discord_roles: DiscordRolesInterface[];
  digital_files: DigitalFilesInterface[];
  web_urls: WebUrlsInterface[];
  seller: User;
  category: CategoryInterface;
  product_analytics: ProductAnalytics;
  is_subscription: boolean;
  subscription_tiers: SubscriptionTier[];
  reviews: ProductReview[];
  created_at: string;
  updated_at: string;
  affiliate_commission: number;
}

export interface CategoryInterface {
  id: number;
  name: string;
  description: string;
  thumbnail_url: string;
  color: string;
  slug: string;
  created_at: string;
  updated_at: string;
}

export interface SubscriptionTier {
  id: string;
  product_id: string;
  tier_id: string;
  price: number;
  tier: {
    id: string;
    frequency_unit_seconds: number;
    frequency_count: number;
    duration_count: number;
    tier_idx: number;
  };
}

export interface CartInterface {
  id: number;
  lines: {
    id: string;
    product: ProductInterface;
    quantity: number;
    affiliate_id: string;
    affiliate: User;
  }[];
}

export interface ProductAnalytics {
  views: number;
  sales: number;
  revenue: number;
  average_rating: number;
  review_count: number;
  recent_sales_count: number;
}

export interface SellerAnalytics {
  user_id: string;
  view_count?: number;
  sale_count?: number;
  sale_amount?: number;
  average_rating: number;
  review_count: number;
  review_count3?: number;
  review_count4?: number;
  review_count5?: number;
  active_listings?: number;
  draft_listings?: number;
  submitted_listings?: number;
  archived_listings?: number;
  inactive_listings?: number;
  total_listings?: number;
}

export interface AnalyticsProduct {
  views: number;
  sales: number;
  revenue: number;
  average_rating: number;
  review_count: number;
  product: ProductInterface;
}

export interface ProductReview {
  id: number;
  rating: number;
  title: string;
  comment: string;
  created_at: string;
  updated_at: string;
  buyer: User;
  product: ProductInterface;
}

export interface UserReview {
  id: string;
  rating: number;
  title: string;
  comment: string;
  created_at: string;
  updated_at: string;
}

export interface Orders {
  orders: OrderDetails[];
  pagination: Pagination;
}

export interface OrderDetails {
  code: string;
  created_at: string;
  id: string;
  lines: Lines[];
  total_price: number;
  status: string;
  transaction: Transaction;
  is_gig: boolean;
}

export interface Lines {
  id: string;
  price: number;
  product: ProductInterface;
  gig: Gig;
}

export interface Transaction {
  created_at: string;
  id: string;
  tx_hash: string;
}

interface Pagination {
  current_page: number;
  total: number;
  total_page: number;
  limit: number;
}

export interface Notifications {
  id: string;
  title: string;
  type: string;
  status: string;
  created_at: string;
  updated_at: string;
}

interface TelegramChannelsInterface {
  id: string;
}

interface DiscordRolesInterface {
  id: string;
}

interface DigitalFilesInterface {
  id: string;
  file_type: string;
  file_size: number;
  file_checksum: string;
}

interface WebUrlsInterface {
  id: string;
}

export interface FollowerUser {
  bio: string;
  display_pic_url: string;
  headline: string;
  id: string;
  is_seller: boolean;
  name: string;
  username: string;
  wallet_address: string;
}

export interface Follower {
  id: string;
  user_id: string;
  followed_id: string;
  created_at: string;
  updated_at: string;
  followed_user: FollowerUser;
}

export interface FollowersResponse {
  following: Follower[];
  pagination: {
    current_page: number;
    limit: number;
    skip: number;
    total: number;
    total_page: number;
  };
}

export type AffiliateAnalytics = {
  affiliate_commission: number;
  sale_amount: number;
  sale_count: number;
  user_id: string;
};

export type Gig = {
  id: string;
  seller_id: string;
  category_id: number;
  subcategory_id: number;
  title: string;
  description: string;
  thumbnail_url: string;
  slug: string;
  created_at: string;
  updated_at: string;
  status: string;
  seller: {
    id: string;
    wallet_address: string;
    username: string;
    display_pic_url: string;
    name: string;
    headline: string;
    bio: string;
    is_seller: boolean;
    header_image_url: string;
  };
  thumbnails: Array<{
    id: string;
    url: string;
    is_default?: boolean;
    position?: number;
  }>;
};

export type GigsResponse = {
  gigs: Gig[];
  pagination: {
    current_page: number;
    total_page: number;
    total: number;
    limit: number;
  };
};

export type GigsCategories = {
  id: number;
  slug: string;
  name: string;
  description: string;
  created_at: string;
  updated_at: string;
};

export interface GigsCategoriesResponse {
  categories: GigsCategories[];
}

export type GigsSubcategory = {
  id: number;
  category_id: number;
  slug: string;
  name: string;
  description: string;
  created_at: string;
  updated_at: string;
  metadata_attributes: Array<{
    id: number;
    subcategory_id: number;
    name: string;
    title: string;
    description: string;
    created_at: string;
    updated_at: string;
    options: Array<{
      id: number;
      attribute_id: number;
      name: string;
      display_name: string;
      value: string;
      created_at: string;
      updated_at: string;
    }>;
  }>;
  features: Array<{
    id: number;
    title: string;
    value_type: string;
    created_at: string;
    updated_at: string;
    subcategory_id: number;
  }>;
};

export interface GigsSubcategoriesResponse {
  subcategories: GigsSubcategory[];
}

export type ServiceInterface = {
  category_id: number;
  created_at: string;
  deleted_at: string;
  description: string;
  faqs: Array<{
    answer: string;
    created_at: string;
    deleted_at: string;
    id: number;
    question: string;
    updated_at: string;
  }>;
  id: string;
  metadata: Array<{
    gig_id: string;
    id: number;
    option_id: number;
  }>;
  packages: Array<{
    created_at: string;
    deleted_at: string;
    delivery_days: number;
    description: string;
    extras: Array<{
      created_at: string;
      deleted_at: string;
      extra_days: number;
      extra_price: number;
      id: number;
      title: string;
      updated_at: string;
    }>;
    fast_delivery_days: number;
    fast_delivery_extra_price: number;
    features: Array<{
      created_at: string;
      deleted_at: string;
      gig_package_id: number;
      id: number;
      subcategory_id: number;
      title: string;
      unit: string;
      updated_at: string;
      value_bool: boolean;
      value_int: number;
      value_string: string;
      value_type: string;
    }>;
    gig_id: string;
    id: number;
    initial_concepts: number;
    name: string;
    price: number;
    revisions: number;
    type: string;
    updated_at: string;
  }>;
  seller: {
    display_pic_url: string;
    header_image_url: string;
    id: string;
    name: string;
    username: string;
    wallet_address: string;
  };
  seller_id: string;
  slug: string;
  status: string;
  subcategory_id: number;
  thumbnail_url: string;
  thumbnails: Array<{
    id: number;
    is_default?: boolean;
    position: number;
    url: string;
  }>;
  title: string;
  updated_at: string;
};
