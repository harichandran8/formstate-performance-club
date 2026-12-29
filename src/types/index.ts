import type { StaticImageData } from "next/image";

export interface Program {
  id: string;
  title: string;
  line: string;
  description: string;
  format: string;
  level: string;
  image: StaticImageData;
  alt: string;
  focus: string;
}

export interface Zone {
  id: string;
  title: string;
  description: string;
  equipment: string[];
  image?: StaticImageData;
  alt?: string;
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  years: number;
  bio: string;
  image: StaticImageData;
  focus: string;
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  months: number;
  featured?: boolean;
  /** One value per entry in `planRows`, in the same order. */
  features: string[];
}

export const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;
export type Day = (typeof days)[number];

export const categories = ["Strength", "Conditioning", "Functional", "Mobility"] as const;
export type Category = (typeof categories)[number];

export interface Session {
  day: Day;
  time: string;
  minutes: number;
  name: string;
  category: Category;
  coach: string;
}

export interface Story {
  name: string;
  goal: string;
  since: string;
  quote: string;
}
