import { IMAGES } from "@/config/images";
import { Transformation, VideoItem, StatisticItem, NavItem } from "./types";

export const TRANSFORMATIONS: Transformation[] = [
  {
    id: "trans-1",
    name: "Marcus Vance",
    goal: "Lean Muscle Gain",
    timeframe: "16 Weeks (Demo)",
    testimonial:
      "Having every set, rep, and progression target mapped out removed all the guesswork. My consistency skyrocketed and my upper-body strength climbed steadily.",
    beforeImage: IMAGES.transformations.before1,
    afterImage: IMAGES.transformations.after1,
    programTitle: "Ultimate Push Pull Legs",
    programSlug: "ultimate-push-pull-legs",
  },
  {
    id: "trans-2",
    name: "Daniel Mercer",
    goal: "Body Recomposition",
    timeframe: "12 Weeks (Demo)",
    testimonial:
      "The 4-day Upper/Lower structure fit right around my work schedule. Pairing the program with simple macro targets made staying on track effortless.",
    beforeImage: IMAGES.transformations.before2,
    afterImage: IMAGES.transformations.after2,
    programTitle: "Muscle Building Fundamentals",
    programSlug: "muscle-building-fundamentals",
  },
  {
    id: "trans-3",
    name: "Ethan Brooks",
    goal: "Strength & Physique",
    timeframe: "14 Weeks (Demo)",
    testimonial:
      "Structured deloads and smart exercise selection kept my joints feeling great while adding significant weight to my compound lifts.",
    beforeImage: IMAGES.transformations.before3,
    afterImage: IMAGES.transformations.after3,
    programTitle: "Strength & Power Program",
    programSlug: "strength-and-power-program",
  },
];

export const EDUCATIONAL_VIDEOS: VideoItem[] = [
  {
    id: "vid-1",
    title: "The Science of Mechanical Tension & Hypertrophy",
    category: "Muscle Growth",
    duration: "14:20",
    description:
      "How training close to failure, full range of motion, and controlled eccentrics drive muscle fiber growth.",
    thumbnail: IMAGES.videos.hypertrophy,
    videoUrl: "/videos",
  },
  {
    id: "vid-2",
    title: "Progressive Overload: 4 Ways to Keep Growing",
    category: "Training Science",
    duration: "11:45",
    description:
      "Why adding weight isn't the only variable—learn how to progress reps, technique, and weekly volume.",
    thumbnail: IMAGES.videos.progressiveOverload,
    videoUrl: "/videos",
  },
  {
    id: "vid-3",
    title: "Evidence-Based Fat Loss Without Losing Muscle",
    category: "Nutrition",
    duration: "16:05",
    description:
      "Setting an optimal caloric deficit, protein intake targets, and maintaining training intensity during a cut.",
    thumbnail: IMAGES.videos.nutritionCut,
    videoUrl: "/videos",
  },
  {
    id: "vid-4",
    title: "Optimizing Recovery, Sleep & Deload Weeks",
    category: "Recovery",
    duration: "09:50",
    description:
      "How to spot systemic fatigue early and program strategic deloads so you come back stronger.",
    thumbnail: IMAGES.videos.recovery,
    videoUrl: "/videos",
  },
];

export const STATISTICS: StatisticItem[] = [
  {
    id: "stat-1",
    label: "Programs Sold",
    value: "85,000+",
    note: "Demo figure",
  },
  {
    id: "stat-2",
    label: "Community Members",
    value: "140,000+",
    note: "Demo figure",
  },
  {
    id: "stat-3",
    label: "Training Programs",
    value: "18+",
    note: "Structured plans",
  },
  {
    id: "stat-4",
    label: "Educational Videos",
    value: "250+",
    note: "Research breakdowns",
  },
];

export const MAIN_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Training Programs",
    href: "/training-programs",
    children: [
      {
        label: "All Training Programs",
        href: "/training-programs",
        description: "Browse & filter every science-based plan",
      },
      {
        label: "Program Collections",
        href: "/collections",
        description: "Curated splits by goal & experience",
      },
      {
        label: "Program Selector Quiz",
        href: "/program-selector",
        description: "Find your ideal plan in 60 seconds",
      },
    ],
  },
  { label: "Nutrition", href: "/nutrition" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Resources", href: "/resources" },
];

export const ANNOUNCEMENT_CONFIG = {
  badge: "PROMO",
  message: "LIMITED TIME OFFER — SAVE 30% ON SELECTED PROGRAMS",
  ctaLabel: "Shop Now",
  ctaHref: "/training-programs",
};
