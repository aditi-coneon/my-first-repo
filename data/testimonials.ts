import { Testimonial, Transformation } from "@/types";

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Jordan Vance",
    role: "Natural Bodybuilder",
    quote:
      "MyFitness took the guesswork out of my off-season. The volume progression and exercise selection are unmatched.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=600&q=80",
    program: "Hypertrophy Fundamentals",
  },
  {
    id: "t2",
    name: "Sofia Alvarez",
    role: "Strength Athlete",
    quote:
      "Between the Powerbuilding program and the IsoPure Whey, my recovery and strength numbers have never been higher.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&w=600&q=80",
    program: "Powerbuilding Elite 5x",
  },
  {
    id: "t3",
    name: "Noah Sterling",
    role: "Software Engineer & Lifter",
    quote:
      "Training at home with the Dumbbell Sculpt plan fit my 50-hour workweek and completely transformed my physique.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?auto=format&fit=crop&w=600&q=80",
    program: "Home Dumbbell Sculpt",
  },
];

export const transformations: Transformation[] = [
  {
    id: "tr1",
    name: "Daniel K., 28",
    duration: "16 Weeks",
    result: "+14 lbs Lean Muscle • -6% Body Fat",
    program: "Hypertrophy Fundamentals",
    story: "Switched from random workouts to structured progressive overload and hit all-time PRs.",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "tr2",
    name: "Maya L., 31",
    duration: "12 Weeks",
    result: "-18 lbs Fat Loss • +45 lb Squat",
    program: "Metabolic Shred 8-Week",
    story: "Focused on high-protein nutrition and 4 weekly lifting sessions without crash dieting.",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "tr3",
    name: "Chris M., 35",
    duration: "20 Weeks",
    result: "1,100 lb Powerlifting Total",
    program: "Powerbuilding Elite 5x",
    story: "Built a thicker back and added 85 lbs to his deadlift in two consecutive cycles.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80",
  },
];
