/**
 * Centralized external media URLs and documented Framer motion constants.
 *
 * External URLs from Framer CDN and Pixabay are intentionally preserved
 * during this phase and centralized here for future migration to `public/`.
 */

export const MEDIA_ASSETS = {
  home: {
    heroVideo: "https://cdn.pixabay.com/video/2021/02/18/65560-515098344.mp4",
    heroPoster:
      "https://framerusercontent.com/images/gJuhjKCfvZ2HidoFRParsfyD8.png?width=1328&height=746",
    introSection:
      "https://framerusercontent.com/images/H7zJCv2GtKJGXxgvMLIphnsNWw.jpg?scale-down-to=1024&width=3000&height=2008",
    projectSalina:
      "https://framerusercontent.com/images/7fbEBcQplvYh9PPFRJHgIOG140.jpg?scale-down-to=1024&width=4904&height=3176",
    projectSolha:
      "https://framerusercontent.com/images/jGysfHDGrIfYUC5IN7F9pOvI.webp?scale-down-to=1024&width=2714&height=1619",
    projectSalvara:
      "https://framerusercontent.com/images/1W1utCAAmKqKgA1IxwM5EPdw9kk.jpg?scale-down-to=1024&width=4621&height=3072",
    ctaBanner:
      "https://framerusercontent.com/images/7ARtMo7mBs9v5recwbvXtW1IQ8.jpg?scale-down-to=2048&width=6240&height=4160",
  },
  nosotros: {
    heroImage:
      "https://framerusercontent.com/images/a1wZMSfMe3t44v0JXIK6rglkJc8.webp?width=1408&height=768",
    experienceImage:
      "https://framerusercontent.com/images/HQu42iNxWQkX7pLxaCrTTYaeoQ.png?scale-down-to=1024&width=1408&height=768",
    ctaImage:
      "https://framerusercontent.com/images/iibx30zUTeRV7w6VdKmUGkYgM.webp?width=1024&height=1024",
  },
  desarrollos: {
    martell:
      "https://framerusercontent.com/images/LYL5QNWVc2Gh72QYYGaUbiQGBp4.jpg?width=3840&height=2160",
    suno:
      "https://framerusercontent.com/images/N3Y5l1SVSa1KSzE0PxwpBRxMMQ.webp?width=1600&height=900",
    lakuun:
      "https://framerusercontent.com/images/64DB9dR7dt6LBs2whEGDVaMQwfg.png?width=3508&height=2480",
    monarca:
      "https://framerusercontent.com/images/bM5lojX9UTL3KUJAA1i5NagREfc.webp?width=3840&height=2160",
  },
} as const;

/**
 * Exact reveal transition parameters extracted from `styles.module.css`
 * (`.rv-1` through `.rv-4` in the Framer export).
 */
export const REVEAL_CONFIG = {
  durationSeconds: 1.488,
  ease: [0.44, 0, 0.15, 1] as const,
  offsetPx: 30,
  viewportMargin: "0px 0px -8% 0px",
} as const;

/**
 * Documented routes that exist vs. routes pending validation/implementation.
 */
export const ROUTE_STATUS = {
  implemented: [
    "/",
    "/nosotros",
    "/desarrollos",
    "/desarrollos/salina",
    "/desarrollos/solha",
  ],
  pending: ["/noticias", "/asesores", "/contact"],
} as const;
