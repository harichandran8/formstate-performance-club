import type { Zone } from "@/types";
import strength from "@/assets/zone-strength.jpg";
import functional from "@/assets/zone-functional.jpg";
import cardio from "@/assets/zone-cardio.jpg";
import coaching from "@/assets/zone-coaching.jpg";

export const zones: Zone[] = [
  { id: "strength", title: "Strength floor", description: "Racks, benches and free weights laid out so you never wait between sets.", equipment: ["6 power racks", "3 lifting platforms", "Dumbbells 2.5–50 kg", "Calibrated plates"], image: strength, alt: "Rows of dumbbells and incline benches on a dark strength floor" },
  { id: "functional", title: "Functional turf", description: "Open floor for carries, sled work and coached ground movement.", equipment: ["20 m sled track", "Kettlebells 8–48 kg", "Rig and rings", "Plyometric boxes"], image: functional, alt: "Coach correcting a push-up on the training turf" },
  { id: "cardio", title: "Conditioning deck", description: "Machines that report pace and power, so effort can be measured and repeated.", equipment: ["Treadmills", "Rowers", "Air bikes", "Ski ergs"], image: cardio, alt: "Line of cardio machines under a strip light" },
  { id: "coaching", title: "Coaching bay", description: "A set-aside area for one-to-one sessions, assessments and technique review.", equipment: ["Private rack", "Video feedback", "Movement screen", "Body composition check"], image: coaching, alt: "Coach spotting a member on an incline bench press" },
  { id: "recovery", title: "Recovery room", description: "Somewhere quiet to bring your heart rate down before you leave.", equipment: ["Compression boots", "Percussion tools", "Mobility mats", "Sauna and cold shower"] },
];
