export type ProgramCategory =
  | "Muscle Building"
  | "Strength Training"
  | "Fat Loss"
  | "Beginner Training"
  | "Advanced Training"
  | "Home Workout";

export type ProductCategory =
  | "Protein Supplements"
  | "Pre-Workout"
  | "Creatine"
  | "Gym Accessories"
  | "Workout Equipment"
  | "Fitness Clothing"
  | "Shakers and Bottles";

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  verified?: boolean;
}

export interface ProgramScheduleDay {
  day: string;
  focus: string;
  exercises: string[];
}

export interface Program {
  id: string;
  name: string;
  category: ProgramCategory;
  shortDescription: string;
  description: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "All Levels";
  duration: string;
  price: number;
  rating: number;
  reviewsCount: number;
  popularity: number;
  image: string;
  included: string[];
  benefits: string[];
  schedule: ProgramScheduleDay[];
  reviews: Review[];
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  previousPrice?: number;
  discountPercent?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  gallery: string[];
  description: string;
  variations: string[];
  details: string[];
  inStock: boolean;
  reviews: Review[];
}

export interface CartItem {
  id: string;
  type: "product" | "program";
  name: string;
  price: number;
  image: string;
  quantity: number;
  variation?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  image: string;
  program: string;
}

export interface Transformation {
  id: string;
  name: string;
  duration: string;
  result: string;
  program: string;
  story: string;
  image: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  joinedDate: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  status: "Confirmed" | "Processing" | "Delivered";
  paymentMethod: "Cash on Delivery" | "UPI" | "Card";
  shippingAddress: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    postalCode: string;
  };
}
