import { useCallback, useEffect, useMemo, useState } from "react";
import type { JSX } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { StorefrontCard } from "@simplishelf/opscards/storefront";
import { StorefrontPressable as Pressable } from "../common/StorefrontPressable";
import {
  ReviewThread,
  type ThreadCraftComment,
  type ThreadCraftData,
  type ThreadCraftLoadMoreRequest,
  type ThreadCraftSubmitPayload,
} from "@simplishelf/threadcraft/native";
import {
  type CreateProductReviewPayload,
  type ProductReviewItem,
  type ProductReviewApi,
} from "../../api/publicProductTypes";
import type { Session } from "../../types/storefront.types";
import type { StorefrontStyles } from "../../styles/common.styles";
import reviewStyles, { getRatingBarWidth } from "./ProductReviewsSection.styles";

interface ProductReviewsSectionProps {
  productId: number;
  domain: string;
  session: Session | null;
  api: ProductReviewApi;
  onOpenAuth?: () => void;
  styles?: StorefrontStyles;
}

const PAGE_SIZE = 50;

const getReviewerName = (review: ProductReviewItem): string =>
  review.displayName || review.guestName || review.authorName || (review.isBusinessReply ? "Store team" : "Customer");

const toThreadComment = (review: ProductReviewItem): ThreadCraftComment => {
  const isBusiness = Boolean(review.isBusinessReply || review.authorType?.toLowerCase() === "business");
  return {
    id: review.reviewId,
    author: getReviewerName(review),
    text: review.review,
    authorAvatarUrl: isBusiness ? review.businessLogoUrl : review.authorAvatarUrl,
    authorType: isBusiness ? "business" : "customer",
    createdAt: review.createdAt,
    parentId: review.parentId ?? null,
    rating: isBusiness ? undefined : review.ratings,
    replies: review.replies?.map(toThreadComment),
    reactions: {},
    isCustomer: !isBusiness,
  };
};

const countRootReviews = (reviews: ProductReviewItem[]): number =>
  reviews.filter((review) => review.parentId == null).length;

const appendUniqueReviews = (
  current: ProductReviewItem[],
  next: ProductReviewItem[],
): ProductReviewItem[] => {
  const existingIds = new Set(current.map((review) => review.reviewId));
  return [...current, ...next.filter((review) => !existingIds.has(review.reviewId))];
};

const ProductReviewsSection = ({
  productId,
  domain,
  session,
  api,
  onOpenAuth,
}: ProductReviewsSectionProps): JSX.Element => {
  const [reviews, setReviews] = useState<ProductReviewItem[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loadedRootCount, setLoadedRootCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [authorName, setAuthorName] = useState("");

  useEffect(() => {
    const fullName = `${session?.firstName || ""} ${session?.lastName || ""}`.trim();
    setAuthorName(fullName || session?.email || "");
  }, [session]);

  const loadReviews = useCallback(async (): Promise<void> => {
    if (!productId || !domain) return;
    setLoading(true);
    setError("");
    setReviews([]);
    setTotalCount(0);
    setLoadedRootCount(0);
    try {
      const page = await api.getProductReviews(domain, productId, 0, PAGE_SIZE);
      const nextReviews = page.data || [];
      setReviews(nextReviews);
      setTotalCount(page.totalDataCount ?? nextReviews.length);
      setLoadedRootCount(countRootReviews(nextReviews));
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Failed to load product reviews.");
    } finally {
      setLoading(false);
    }
  }, [api, domain, productId]);

  useEffect(() => {
    void loadReviews();
  }, [loadReviews]);

  const stats = useMemo(() => {
    const rootReviews = reviews.filter((review) => review.parentId == null && !review.isBusinessReply);
    const distribution: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    let ratingSum = 0;
    for (const review of rootReviews) {
      const score = Math.max(1, Math.min(5, Math.round(review.ratings || 5)));
      distribution[score] += 1;
      ratingSum += review.ratings || 5;
    }
    return {
      average: rootReviews.length ? (ratingSum / rootReviews.length).toFixed(1) : "5.0",
      count: totalCount || rootReviews.length,
      distribution,
    };
  }, [reviews, totalCount]);

  const data = useMemo<ThreadCraftData>(() => ({
    id: `product-review-${productId}`,
    kind: "review",
    title: "Customer reviews",
    comments: reviews.map(toThreadComment),
    showRating: true,
    totalRootComments: totalCount,
    hasMore: loadedRootCount < totalCount,
    authorTypeStyles: {
      customer: { label: "Customer", icon: "👤" },
      business: { label: "Business", icon: "🏢" },
    },
  }), [loadedRootCount, productId, reviews, totalCount]);

  const handleLoadMore = useCallback(async (
    request: ThreadCraftLoadMoreRequest,
  ): Promise<{ comments: ThreadCraftComment[]; hasMore: boolean }> => {
    const start = Math.max(request.offset, loadedRootCount);
    const page = await api.getProductReviews(domain, productId, start, start + request.limit);
    const nextReviews = page.data || [];
    const nextRootCount = countRootReviews(nextReviews);
    setReviews((current) => appendUniqueReviews(current, nextReviews));
    setLoadedRootCount((current) => current + nextRootCount);
    const nextTotal = page.totalDataCount ?? totalCount;
    setTotalCount(nextTotal);
    return {
      comments: nextReviews.map(toThreadComment),
      hasMore: start + nextRootCount < nextTotal,
    };
  }, [api, domain, loadedRootCount, productId, totalCount]);

  const handleSubmit = useCallback(async (
    payload: ThreadCraftSubmitPayload,
  ): Promise<ThreadCraftComment> => {
    const isRootReview = payload.parentId == null;
    if (isRootReview && !session) throw new Error("Sign in before posting a product review.");
    if (isRootReview && !payload.rating) throw new Error("Choose a rating before posting your review.");

    const fullName = `${session?.firstName || ""} ${session?.lastName || ""}`.trim();
    const request: CreateProductReviewPayload = {
      ratings: isRootReview ? payload.rating : 0,
      review: payload.text,
      parentId: payload.parentId == null ? null : Number(payload.parentId),
      displayName: payload.authorName?.trim() || authorName.trim() || fullName || "Customer",
      email: payload.authorEmail?.trim() || session?.email || undefined,
    };
    const savedReview = await api.addReview(domain, productId, request);
    setReviews((current) => isRootReview
      ? [savedReview, ...current.filter((review) => review.reviewId !== savedReview.reviewId)]
      : appendUniqueReviews(current, [savedReview]));
    if (isRootReview) {
      setTotalCount((current) => current + 1);
      setLoadedRootCount((current) => current + 1);
      setSuccessMessage("Thank you — your review has been posted.");
    } else {
      setSuccessMessage("Your reply has been posted.");
    }
    setError("");
    return toThreadComment(savedReview);
  }, [api, authorName, domain, productId, session]);

  const renderStars = (score: number): JSX.Element => (
    <View style={reviewStyles.starsRow}>
      <Text style={reviewStyles.starText}>
        {"★".repeat(Math.max(0, Math.min(5, Math.round(score))))}
        {"☆".repeat(5 - Math.max(0, Math.min(5, Math.round(score))))}
      </Text>
    </View>
  );

  return (
    <View style={reviewStyles.container}>
      <Text style={reviewStyles.mainHeading}>Customer Reviews</Text>

      <StorefrontCard style={reviewStyles.breakdownCard}>
        <View style={reviewStyles.scoreSummary}>
          <Text style={reviewStyles.bigScore}>{stats.average}</Text>
          <View style={reviewStyles.scoreStars}>{renderStars(Number(stats.average))}</View>
          <Text style={reviewStyles.totalRatingsText}>
            {stats.count} global {stats.count === 1 ? "rating" : "ratings"}
          </Text>
        </View>
        <View style={reviewStyles.barDistribution}>
          {[5, 4, 3, 2, 1].map((star) => {
            const count = stats.distribution[star] || 0;
            const percentage = stats.count > 0 ? Math.round((count / stats.count) * 100) : 0;
            return (
              <View key={star} style={reviewStyles.barRow}>
                <Text style={reviewStyles.barLabel}>{star} star</Text>
                <View style={reviewStyles.barTrack}>
                  <View style={[reviewStyles.barFill, getRatingBarWidth(percentage)]} />
                </View>
                <Text style={reviewStyles.barPct}>{percentage}%</Text>
              </View>
            );
          })}
        </View>
      </StorefrontCard>

      {!session && (
        <View style={reviewStyles.authBanner}>
          <Text style={reviewStyles.authBannerText}>
            Sign in to write a product review. You can still reply to existing reviews.
          </Text>
          <Pressable style={reviewStyles.signInButton} onPress={() => onOpenAuth?.()}>
            <Text style={reviewStyles.signInButtonText}>Sign in to write a review</Text>
          </Pressable>
        </View>
      )}
      {error ? <Text style={reviewStyles.errorText}>{error}</Text> : null}
      {successMessage ? <Text style={reviewStyles.statusMessage}>{successMessage}</Text> : null}

      {loading ? (
        <View style={reviewStyles.loadingContainer}>
          <ActivityIndicator size="large" color="#127c78" />
          <Text style={reviewStyles.loadingText}>Loading reviews…</Text>
        </View>
      ) : (
        <ReviewThread
          data={data}
          currentUser={authorName || "Customer"}
          showHeader={false}
          initialRootLimit={PAGE_SIZE}
          loadMoreCount={PAGE_SIZE}
          allowReplies
          allowNewComments={Boolean(session)}
          allowAttachments={false}
          allowReactions
          showRating
          allowRatingInput={Boolean(session)}
          replyAuthorTypes={["customer"]}
          newCommentAuthorType="customer"
          newCommentPosition="start"
          identityFields={{
            authorName: {
              label: "Your name",
              placeholder: "Name shown with your review or reply",
              value: authorName,
              required: true,
            },
            authorEmail: {
              label: "Email (optional)",
              placeholder: "you@example.com",
              value: session?.email || "",
              keyboardType: "email-address",
            },
          }}
          onLoadMore={handleLoadMore}
          onSubmitComment={handleSubmit}
        />
      )}
    </View>
  );
};

export { ProductReviewsSection };
export default ProductReviewsSection;
