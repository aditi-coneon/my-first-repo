/**
 * Centralized image path configuration.
 * Replace these paths with custom assets in `public/assets/...` anytime.
 */
export const IMAGES = {
  heroMain: "/image.png",
  heroSecondary: "/image%20copy.png",
  programFinderBg: "/image%20copy%203.png",
  nutritionFeature: "/image%20copy%202.png",
  programs: {
    muscleBuilding: "/image.png",
    pushPullLegs: "/image%20copy.png",
    strengthPower: "/image%20copy%202.png",
    fullBody: "/image%20copy%203.png",
    beginner: "/image.png",
    advanced: "/image%20copy.png",
  },
  transformations: {
    before1: "/image%20copy%202.png",
    after1: "/image%20copy.png",
    before2: "/image%20copy%203.png",
    after2: "/image.png",
    before3: "/image%20copy.png",
    after3: "/image%20copy%203.png",
  },
  videos: {
    hypertrophy: "/image.png",
    progressiveOverload: "/image%20copy.png",
    nutritionCut: "/image%20copy%202.png",
    recovery: "/image%20copy%203.png",
  },
  fallback: "/image.png",
} as const;
