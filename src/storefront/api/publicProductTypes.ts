export interface ProductReviewItem {
  reviewId: number;
  ratings: number;
  score: number;
  review: string;
  userId?: number;
  displayName?: string;
  guestName?: string;
  guestEmail?: string;
  productId: number;
  parentId?: number | null;
  createdAt: string;
  updatedAt?: string;
  isBusinessReply?: boolean;
  authorName?: string;
  authorAvatarUrl?: string;
  authorType?: "Business" | "Customer" | string;
  businessLogoUrl?: string;
  replies?: ProductReviewItem[];
}

export interface ProductReviewPageResponse {
  data?: ProductReviewItem[];
  totalDataCount?: number;
}

export interface CreateProductReviewPayload {
  ratings?: number;
  review: string;
  displayName?: string;
  guestName?: string;
  email?: string;
  guestEmail?: string;
  parentId?: number | null;
}

export type ProductReviewApi = {
  getProductReviews: (
    domain: string,
    productId: number,
    start?: number,
    end?: number,
  ) => Promise<ProductReviewPageResponse>;
  addReview: (
    domain: string,
    productId: number,
    payload: CreateProductReviewPayload,
  ) => Promise<ProductReviewItem>;
};

export type PublicProductChatMessage = {
  role: "user" | "assistant" | string;
  content: string;
  createdAt?: string;
};

export type PublicProductChatHistory = {
  chatId: string;
  messages: PublicProductChatMessage[];
};

export type PublicProductChatAnswer = {
  chatId: string;
  answer: string;
  modelUsed?: string;
  productId: number;
  variantId?: number | null;
};

export type PublicProductChatRequest = {
  chatId?: string;
  variantId?: number;
  question: string;
};

export type ProductAssistantApi = {
  getProductChatHistory: (
    domain: string,
    productId: number,
    chatId: string,
    token?: string,
  ) => Promise<PublicProductChatHistory>;
  askProductAssistant: (
    domain: string,
    productId: number,
    payload: PublicProductChatRequest,
    token?: string,
  ) => Promise<PublicProductChatAnswer>;
};
