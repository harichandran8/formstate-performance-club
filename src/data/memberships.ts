import type { Plan } from "@/types";

export const planRows = ["Gym floor", "Recovery room", "Group classes", "Personal training", "Guest passes"] as const;

export const plans: Plan[] = [
  { id: "monthly", name: "Monthly", price: 2499, months: 1, features: ["All opening hours", "2 visits a week", "8 a month", "Paid add-on", "—"] },
  { id: "quarterly", name: "Quarterly", price: 6499, months: 3, features: ["All opening hours", "3 visits a week", "Unlimited", "2 sessions", "2"] },
  { id: "annual", name: "Annual", price: 21999, months: 12, featured: true, features: ["All opening hours", "Unlimited", "Unlimited", "12 sessions", "8"] },
];

export const inr = (value: number) => `₹${value.toLocaleString("en-IN")}`;
export const perMonth = (plan: Plan) => Math.round(plan.price / plan.months);
export const saving = (plan: Plan) => plans[0].price * plan.months - plan.price;
