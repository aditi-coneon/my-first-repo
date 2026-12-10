export interface Program {
  id: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  price: number;
  originalPrice?: number;
  duration: string;
  experience: "Beginner" | "Intermediate" | "Advanced" | "All Levels";
  category:
    | "Muscle Building"
    | "Fat Loss"
    | "Strength Training"
    | "Powerbuilding"
    | "Beginner"
    | "Advanced";
  goal: string[];
  trainingDays: number;
  rating: number;
  reviewCount: number;
  equipment: string[];
  features: string[];
  featured?: boolean;
}

export interface Transformation {
  id: string;
  name: string;
  goal: string;
  timeframe: string;
  testimonial: string;
  beforeImage: string;
  afterImage: string;
  programTitle: string;
  programSlug: string;
}

export interface VideoItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
}

export interface StatisticItem {
  id: string;
  label: string;
  value: string;
  note: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
}
