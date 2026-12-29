import type { Program } from "@/types";
import strength from "@/assets/strength.jpg";
import personal from "@/assets/personal.jpg";
import functional from "@/assets/functional.jpg";
import hiit from "@/assets/hiit.jpg";
import conditioning from "@/assets/conditioning.jpg";
import mobility from "@/assets/mobility.jpg";

export const programs: Program[] = [
  { id: "strength", title: "Strength Training", line: "Load it. Own it.", description: "Squat, hinge, press and pull in twelve-week blocks. Your working weights are logged so every session starts from the last one.", format: "60 min · up to 12", level: "All levels", image: strength, alt: "Athlete setting up a barbell deadlift", focus: "40% 55%" },
  { id: "personal", title: "Personal Training", line: "One coach. One plan.", description: "A movement assessment, a written programme and a coach beside you to correct each rep. Reviewed every six weeks.", format: "60 min · 1 to 1", level: "All levels", image: personal, alt: "Coach guiding a member through a dumbbell hinge", focus: "45% 40%" },
  { id: "functional", title: "Functional Fitness", line: "Strength that travels.", description: "Barbells, kettlebells, sleds and bodyweight work combined, with technique taught before intensity is added.", format: "55 min · up to 14", level: "Some experience", image: functional, alt: "Athlete holding an overhead squat", focus: "50% 45%" },
  { id: "hiit", title: "HIIT", line: "Short rest. Full effort.", description: "Timed intervals on ropes, bikes and the turf. Every movement has a scaled option, so you set the ceiling.", format: "40 min · up to 16", level: "All levels", image: hiit, alt: "Athlete working battle ropes under a concrete roof", focus: "68% 60%" },
  { id: "conditioning", title: "Conditioning", line: "Build the engine.", description: "Run, row and ride at measured paces to raise the work you can sustain and how fast you recover from it.", format: "50 min · up to 16", level: "All levels", image: conditioning, alt: "Runner in motion on a city street", focus: "50% 60%" },
  { id: "mobility", title: "Mobility & Recovery", line: "Earn the range.", description: "Controlled joint work, breathing and soft-tissue sessions that keep you training next week and next year.", format: "45 min · up to 12", level: "All levels", image: mobility, alt: "Athlete holding a seated hamstring stretch", focus: "55% 55%" },
];
