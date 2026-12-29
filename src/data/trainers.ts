import type { Trainer } from "@/types";
import arjun from "@/assets/coach-arjun.jpg";
import elena from "@/assets/coach-elena.jpg";
import marcus from "@/assets/coach-marcus.jpg";
import tara from "@/assets/coach-tara.jpg";

export const trainers: Trainer[] = [
  { id: "arjun", name: "Arjun Menon", role: "Head of Strength", years: 11, bio: "Coaches the barbell lifts from first session to competition. Patient with technique, strict with the log.", image: arjun, focus: "50% 25%" },
  { id: "elena", name: "Elena D’Souza", role: "Boxing & HIIT", years: 7, bio: "Builds sharp, well-paced interval sessions and teaches footwork before power.", image: elena, focus: "50% 25%" },
  { id: "marcus", name: "Marcus Adeyemi", role: "Conditioning", years: 9, bio: "A former middle-distance runner who programmes by pace and heart rate, not guesswork.", image: marcus, focus: "50% 20%" },
  { id: "tara", name: "Tara Sequeira", role: "Functional & Mobility", years: 6, bio: "Helps desk-bound beginners move well first, then load what they have earned.", image: tara, focus: "50% 60%" },
];
