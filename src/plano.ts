// Core of ARA 1189 Loneliness Plan (Plano de Solidão).
export interface PlanInput {
  minutes_per_day: number; comfort: number; interests: string[];
  barriers?: string[]; completed?: boolean[];
}
export interface Activity { id: string; tag: string; level: number; minutes: number; en: string }
export const CATALOG: Activity[] = [
  { id: "send_song", tag: "music", level: 1, minutes: 5, en: "Send a song you love to someone" },
  { id: "book_note", tag: "books", level: 1, minutes: 10, en: "Share a short book note in a group/chat" },
  { id: "short_walk", tag: "walking", level: 1, minutes: 15, en: "Short walk where people pass by" },
  { id: "voice_note", tag: "music", level: 2, minutes: 5, en: "Send a friendly voice note" },
  { id: "book_club_visit", tag: "books", level: 3, minutes: 45, en: "Visit a book club/library event" },
  { id: "walk_together", tag: "walking", level: 3, minutes: 30, en: "Invite someone for a walk" },
  { id: "small_class", tag: "learning", level: 4, minutes: 60, en: "Join a small class or workshop" },
  { id: "host_tea", tag: "home", level: 4, minutes: 45, en: "Host a tiny tea/coffee at home" },
  { id: "volunteer_shift", tag: "helping", level: 5, minutes: 90, en: "Volunteer for a short shift" },
  { id: "photo_share", tag: "any", level: 1, minutes: 5, en: "Share a photo and ask a question" },
  { id: "market_hello", tag: "any", level: 2, minutes: 15, en: "Chat briefly at a local market/caf\u00e9" },
  { id: "group_game", tag: "games", level: 3, minutes: 45, en: "Join a casual group game" }
];
export const DEMO: PlanInput = {"minutes_per_day": 30, "comfort": 2, "interests": ["music", "books", "walking"], "barriers": ["shyness", "evenings"], "completed": [true, true, false, true, false, false, true]};
export function buildPlan(input: PlanInput) {
  if (!(input.minutes_per_day > 0 && input.minutes_per_day <= 480))
    throw new Error("minutes_per_day must be 1-480");
  if (!(input.comfort >= 1 && input.comfort <= 5))
    throw new Error("comfort must be 1-5");
  const interests = (input.interests ?? []).map((s) => String(s).toLowerCase());
  const used = new Set<string>();
  const days = [];
  for (let day = 1; day <= 7; day++) {
    const level = Math.min(5, input.comfort + Math.floor((day - 1) / 3));
    const pool = CATALOG.filter((a) => !used.has(a.id)).sort((a, b) => {
      const score = (x: Activity) =>
        (interests.includes(x.tag) ? 0 : x.tag === "any" ? 2 : 4) +
        Math.abs(x.level - level) * 2 + x.minutes / 100;
      return score(a) - score(b);
    });
    const pick = pool[0];
    used.add(pick.id);
    const fallback = CATALOG.filter((a) => a.level === 1 && a.id !== pick.id)
      .sort((a, b) => a.minutes - b.minutes)[0];
    days.push({ day, level, activity: pick.id, title_en: pick.en,
      minutes: Math.min(input.minutes_per_day, pick.minutes + (day - 1) * 2),
      fallback: fallback.id });
  }
  const tips = ["shyness", "evenings", "energy", "transport"];
  const barrier_tips = (input.barriers ?? []).filter((b) => tips.includes(b));
  const completed = input.completed ?? [];
  const adherence = completed.length
    ? completed.filter(Boolean).length / completed.length : null;
  return { days, total_minutes: days.reduce((s, d) => s + d.minutes, 0),
    start_level: input.comfort, end_level: days[6].level, barrier_tips, adherence };
}
