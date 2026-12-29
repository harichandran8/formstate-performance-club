import { days, type Category, type Day, type Session } from "@/types";

type Row = [time: string, minutes: number, name: string, category: Category, coach: string];

const A = "Arjun Menon", E = "Elena D’Souza", M = "Marcus Adeyemi", T = "Tara Sequeira";

const week: Record<Day, Row[]> = {
  Monday: [["06:00", 60, "Barbell Foundations", "Strength", A], ["07:30", 40, "Interval 40", "Conditioning", E], ["12:30", 45, "Mobility Reset", "Mobility", T], ["18:00", 55, "Functional Build", "Functional", T], ["19:15", 50, "Engine Room", "Conditioning", M]],
  Tuesday: [["06:00", 50, "Engine Room", "Conditioning", M], ["08:00", 55, "Functional Build", "Functional", T], ["17:30", 60, "Lower Body Strength", "Strength", A], ["19:00", 40, "Boxing Intervals", "Conditioning", E], ["20:00", 45, "Mobility Reset", "Mobility", T]],
  Wednesday: [["06:00", 60, "Upper Body Strength", "Strength", A], ["07:30", 45, "Mobility Reset", "Mobility", T], ["12:30", 40, "Interval 40", "Conditioning", E], ["18:00", 60, "Barbell Foundations", "Strength", A], ["19:15", 55, "Functional Build", "Functional", T]],
  Thursday: [["06:00", 40, "Boxing Intervals", "Conditioning", E], ["08:00", 60, "Lower Body Strength", "Strength", A], ["17:30", 55, "Functional Build", "Functional", T], ["19:00", 50, "Engine Room", "Conditioning", M], ["20:00", 45, "Mobility Reset", "Mobility", T]],
  Friday: [["06:00", 60, "Full Body Strength", "Strength", A], ["07:30", 40, "Interval 40", "Conditioning", E], ["12:30", 55, "Functional Build", "Functional", T], ["18:00", 50, "Engine Room", "Conditioning", M], ["19:15", 60, "Barbell Foundations", "Strength", A]],
  Saturday: [["07:00", 50, "Long Run Club", "Conditioning", M], ["08:30", 60, "Open Platform", "Strength", A], ["10:00", 55, "Team Functional", "Functional", T], ["11:15", 45, "Recovery Flow", "Mobility", T]],
};

export const sessions: Session[] = days.flatMap((day) =>
  week[day].map(([time, minutes, name, category, coach]) => ({ day, time, minutes, name, category, coach })),
);
