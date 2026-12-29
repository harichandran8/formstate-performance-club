export const nav = [
  { href: "#programs", label: "Programs" },
  { href: "#club", label: "The Club" },
  { href: "#coaches", label: "Coaches" },
  { href: "#timetable", label: "Timetable" },
  { href: "#membership", label: "Membership" },
];

export const hours = [
  { days: "Monday to Friday", time: "05:30 – 22:00" },
  { days: "Saturday", time: "06:30 – 20:00" },
  { days: "Sunday", time: "Closed" },
];

/** Replace the placeholders before using this for a real business. */
export const contact = {
  location: "[Your city] — street address placeholder",
  email: "[email placeholder]",
  phone: "[phone placeholder]",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ?? "",
};

/** Add profile URLs to turn these into links. */
export const socials: { label: string; href: string | null }[] = [
  { label: "Instagram", href: null },
  { label: "YouTube", href: null },
  { label: "LinkedIn", href: null },
];
