import { useEffect, useState } from "react";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import ImageNotSupportedIcon from "@mui/icons-material/ImageNotSupported";

import IconButton from "../buttons/IconButton";
import { SecondaryFont } from "../fonts";
import styles from "./ProductImageCarousel.module.scss";

const CarouselArrow = ({
  direction,
  className,
}: {
  direction: "left" | "right";
  className?: string;
}): JSX.Element => (
  <svg
    aria-hidden="true"
    className={className}
    focusable="false"
    height="1em"
    viewBox="0 0 24 24"
    width="1em"
  >
    <path
      d={
        direction === "left"
          ? "M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z"
          : "M8.59 16.59 10 18l-6-6 6-6 1.41 1.41L13.17 12z"
      }
      fill="currentColor"
    />
  </svg>
);

/**
 * Image data structure for the carousel
 */
export interface CarouselImage {
  url: string;
  label?: string;
}

/**
 * Carousel variant determines the layout and behavior
 * - mini: Compact carousel for list items (fixed size, counter below, nav buttons)
 * - full: Full-size carousel with thumbnail strip for modals
 * - grid: Carousel for data grids (shows arrows on hover, dots for navigation)
 */
export type CarouselVariant = "mini" | "full" | "grid";

/**
 * Props for the unified ProductImageCarousel component
 */
export interface ProductImageCarouselProps {
  /** Array of images to display */
  images?: CarouselImage[];
  /** Carousel variant - determines layout and behavior */
  variant?: CarouselVariant;
  /** Size in pixels (for mini and grid variants) */
  size?: number;
  /** Fallback letter to show when no images (for grid variant) */
  fallbackLetter?: string;
  /** Custom class name for the container */
  className?: string;
}

/**
 * Unified Product Image Carousel Component
 *
 * A flexible image carousel that adapts to different use cases through the variant prop.
 *
 * Variants:
 * - **mini**: Compact carousel for list items
 *   - Fixed size (default 72px)
 *   - Navigation arrows always visible (outside image)
 *   - Image counter below ("1/5")
 *   - Slide transition animations
 *   - Image preloading
 *
 * - **full**: Full-size carousel for modals and detail views
 *   - Responsive size
 *   - Thumbnail strip below main image
 *   - Navigation arrows on sides
 *   - Image counter overlay
 *
 * - **grid**: Carousel for data grid cells
 *   - Fixed size (default 150px)
 *   - Navigation arrows show on hover only
 *   - Dot indicators for navigation
 *   - Avatar fallback when no images
 *
 * Common Features:
 * - Circular navigation (wraps at ends)
 * - Error handling with fallback placeholder
 * - Event bubbling prevention (stopPropagation)
 * - Accessible with keyboard navigation
 *
 * @example
 * // Mini variant for list items
 * <ProductImageCarousel images={product.images} variant="mini" size={72} />
 *
 * @example
 * // Full variant for modals
 * <ProductImageCarousel images={product.images} variant="full" />
 *
 * @example
 * // Grid variant for data grids
 * <ProductImageCarousel images={product.images} variant="grid" size={150} fallbackLetter="P" />
 */
const ProductImageCarousel = ({
  images,
  variant = "mini",
  size = variant === "grid" ? 150 : 72,
  fallbackLetter = "P",
  className = "",
}: ProductImageCarouselProps): JSX.Element => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<"left" | "right" | null>(null);

  // Filter out empty/invalid images
  const validImages = (images ?? []).filter((img) => img.url);
  const hasMultipleImages = validImages.length > 1;

  /**
   * Preload all images for instant transitions (mini and full variants)
   */
  useEffect(() => {
    if (variant !== "grid" && validImages.length > 0) {
      validImages.forEach((img) => {
        const imageElement = new Image();
        imageElement.src = img.url;
      });
    }
  }, [validImages, variant]);

  // Reset index if images change and current index is out of bounds
  useEffect(() => {
    if (currentIndex >= validImages.length) {
      setCurrentIndex(0);
    }
  }, [validImages.length, currentIndex]);

  /**
   * Navigate to previous image with circular wrapping
   */
  const handlePrev = (e: React.MouseEvent): void => {
    e.stopPropagation();
    if (hasMultipleImages && direction === null) {
      if (variant === "mini") {
        setDirection("left");
        setTimeout(() => setDirection(null), 300);
      } else if (variant === "grid") {
        setDirection("left");
        setTimeout(() => setDirection(null), 200);
      }
      setCurrentIndex((prev) =>
        prev === 0 ? validImages.length - 1 : prev - 1,
      );
    }
  };

  /**
   * Navigate to next image with circular wrapping
   */
  const handleNext = (e: React.MouseEvent): void => {
    e.stopPropagation();
    if (hasMultipleImages && direction === null) {
      if (variant === "mini") {
        setDirection("right");
        setTimeout(() => setDirection(null), 300);
      } else if (variant === "grid") {
        setDirection("right");
        setTimeout(() => setDirection(null), 200);
      }
      setCurrentIndex((prev) =>
        prev === validImages.length - 1 ? 0 : prev + 1,
      );
    }
  };

  /**
   * Jump to specific image by index
   */
  const handleDotClick = (index: number, e: React.MouseEvent): void => {
    e.stopPropagation();
    setCurrentIndex(index);
  };

  // ============================================================================
  // EMPTY STATE
  // ============================================================================

  if (validImages.length === 0) {
    if (variant === "grid") {
      return (
        <Avatar
          variant="square"
          className={`${styles["carousel__empty-avatar"]} ${className}`}
          style={{ "--carousel-size": `${size}px` } as React.CSSProperties}
        >
          {fallbackLetter}
        </Avatar>
      );
    }

    return (
      <Box
        className={`${styles["carousel__empty"]} ${
          styles[`carousel__empty--${variant}`]
        } ${styles["carousel__empty--sized"]} ${className}`}
        style={{ "--carousel-size": `${size}px` } as React.CSSProperties}
      >
        <ImageNotSupportedIcon
          color="disabled"
          className={
            variant === "mini" ? styles["carousel__empty-icon--mini"] : ""
          }
        />
        {variant === "full" && <SecondaryFont>No images</SecondaryFont>}
      </Box>
    );
  }

  const currentImage = validImages[currentIndex];

  // ============================================================================
  // MINI VARIANT
  // ============================================================================

  if (variant === "mini") {
    return (
      <Box
        className={`${styles["carousel--mini"]} ${className}`}
        style={{ "--carousel-size": `${size}px` } as React.CSSProperties}
      >
        <Box className={styles["carousel--mini__image-container"]}>
          <Box className={styles["carousel--mini__image-wrapper"]}>
            <Box
              component="img"
              src={currentImage.url}
              alt={currentImage.label || `Product image ${currentIndex + 1}`}
              className={`${styles["carousel--mini__image"]} ${
                direction
                  ? styles[`carousel--mini__image--slide-${direction}`]
                  : ""
              }`}
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect fill="%23f0f0f0" width="100" height="100"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23999" font-size="10">No Image</text></svg>';
              }}
            />
          </Box>
          {hasMultipleImages && (
            <>
              <IconButton data-test-id="src-components-carousel-productimagecarousel-action-311"
                onClick={handlePrev}
                size="small"
                disabled={direction !== null}
                className={`${styles["carousel--mini__nav-button"]} ${styles["carousel--mini__nav-button--prev"]}`}
              >
                <CarouselArrow
                  direction="left"
                  className={styles["carousel--mini__nav-icon"]}
                />
              </IconButton>
              <IconButton data-test-id="src-components-carousel-productimagecarousel-action-321"
                onClick={handleNext}
                size="small"
                disabled={direction !== null}
                className={`${styles["carousel--mini__nav-button"]} ${styles["carousel--mini__nav-button--next"]}`}
              >
                <CarouselArrow
                  direction="right"
                  className={styles["carousel--mini__nav-icon"]}
                />
              </IconButton>
            </>
          )}
        </Box>

        {/* Counter and Label */}
        <Box className={styles["carousel--mini__info"]}>
          {hasMultipleImages && (
            <Box className={styles["carousel__counter"]}>
              {currentIndex + 1}/{validImages.length}
            </Box>
          )}
          {currentImage.label && (
            <Box className={styles["carousel__label"]}>
              {currentImage.label}
            </Box>
          )}
        </Box>
      </Box>
    );
  }

  // ============================================================================
  // FULL VARIANT
  // ============================================================================

  if (variant === "full") {
    return (
      <Box className={`${styles["carousel--full"]} ${className}`}>
        {/* Main Image with Navigation */}
        <Box className={styles["carousel--full__main"]}>
          <IconButton data-test-id="src-components-carousel-productimagecarousel-action-361"
            onClick={handlePrev}
            size="small"
            disabled={!hasMultipleImages}
            className={`${styles["carousel--full__nav"]} ${
              styles["carousel--full__nav--left"]
            } ${
              !hasMultipleImages ? styles["carousel--full__nav--disabled"] : ""
            }`}
          >
            <CarouselArrow direction="left" />
          </IconButton>

          <Box className={styles["carousel--full__image-wrapper"]}>
            <Box
              component="img"
              src={currentImage.url}
              alt={currentImage.label || `Product image ${currentIndex + 1}`}
              className={styles["carousel--full__image"]}
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect fill="%23f0f0f0" width="100" height="100"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23999" font-size="12">No Image</text></svg>';
              }}
            />
          </Box>

          <IconButton data-test-id="src-components-carousel-productimagecarousel-action-387"
            onClick={handleNext}
            size="small"
            disabled={!hasMultipleImages}
            className={`${styles["carousel--full__nav"]} ${
              styles["carousel--full__nav--right"]
            } ${
              !hasMultipleImages ? styles["carousel--full__nav--disabled"] : ""
            }`}
          >
            <CarouselArrow direction="right" />
          </IconButton>
        </Box>

        {/* Image Counter and Label */}
        <Box className={styles["carousel--full__info"]}>
          {hasMultipleImages && (
            <Box className={styles["carousel__counter"]}>
              {currentIndex + 1}/{validImages.length}
            </Box>
          )}
          {currentImage.label && (
            <Box className={styles["carousel__label"]}>
              {currentImage.label}
            </Box>
          )}
        </Box>

        {/* Thumbnail Strip */}
        <Box className={styles["carousel--full__thumbnails"]}>
          {validImages.map((img, idx) => (
            <Box
              key={idx}
              onClick={(e) => handleDotClick(idx, e)}
              className={`${styles["carousel--full__thumbnail"]} ${
                idx === currentIndex
                  ? styles["carousel--full__thumbnail--active"]
                  : ""
              }`}
            >
              <Box
                component="img"
                src={img.url}
                alt={img.label || `Thumbnail ${idx + 1}`}
                className={styles["carousel--full__thumbnail-image"]}
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36"><rect fill="%23f0f0f0" width="36" height="36"/></svg>';
                }}
              />
            </Box>
          ))}
        </Box>
      </Box>
    );
  }

  // ============================================================================
  // GRID VARIANT
  // ============================================================================

  return (
    <Box
      className={`${styles["carousel--grid"]} ${styles["carousel--grid--sized"]} ${className}`}
      style={{ "--carousel-size": `${size}px` } as React.CSSProperties}
    >
      {/* Image Container with overlaid controls */}
      <Box className={styles["carousel--grid__image-container"]}>
        <Avatar
          variant="square"
          src={currentImage.url}
          className={`${styles["carousel--grid__avatar"]} ${
            direction ? styles[`carousel--grid__avatar--${direction}`] : ""
          }`}
        >
          {fallbackLetter}
        </Avatar>

        {/* Left Arrow - overlaid on image */}
        {hasMultipleImages && (
          <IconButton
            data-test-id="product-grid-carousel-prev"
            onClick={handlePrev}
            size="small"
            className={`${styles["carousel--grid__nav"]} ${styles["carousel--grid__nav--prev"]}`}
          >
            <CarouselArrow
              direction="left"
              className={styles["carousel--grid__nav-icon"]}
            />
          </IconButton>
        )}

        {/* Right Arrow - overlaid on image */}
        {hasMultipleImages && (
          <IconButton
            data-test-id="product-grid-carousel-next"
            onClick={handleNext}
            size="small"
            className={`${styles["carousel--grid__nav"]} ${styles["carousel--grid__nav--next"]}`}
          >
            <CarouselArrow
              direction="right"
              className={styles["carousel--grid__nav-icon"]}
            />
          </IconButton>
        )}

        {/* Dots at bottom inside image */}
        {hasMultipleImages && (
          <Box className={styles["carousel--grid__dots"]}>
            {validImages.map((_, idx) => (
              <Box
                key={idx}
                component="span"
                onClick={(e) => handleDotClick(idx, e)}
                className={`${styles["carousel--grid__dot"]} ${
                  idx === currentIndex
                    ? styles["carousel--grid__dot--active"]
                    : ""
                }`}
              />
            ))}
          </Box>
        )}
      </Box>

      {/* Label below */}
      <Box
        data-test-id="product-grid-carousel-label"
        className={styles["carousel--grid__label"]}
      >
        {currentImage.label || "Image"}
      </Box>
    </Box>
  );
};

export default ProductImageCarousel;
