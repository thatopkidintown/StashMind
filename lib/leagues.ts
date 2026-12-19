export interface LeagueInfo {
  id: "pewter" | "copper" | "brass" | "jade";
  name: "Pewter" | "Copper" | "Brass" | "Jade";
  gemUrl: string;
  minXp: number;
}

export const LEAGUES: LeagueInfo[] = [
  { id: "pewter", name: "Pewter", gemUrl: "/gems/pewter.png", minXp: 0 },
  { id: "copper", name: "Copper", gemUrl: "/gems/copper.png", minXp: 150 },
  { id: "brass", name: "Brass", gemUrl: "/gems/brass.png", minXp: 400 },
  { id: "jade", name: "Jade", gemUrl: "/gems/jade.png", minXp: 800 },
];

export function getLeagueForXp(xp: number): LeagueInfo {
  for (let i = LEAGUES.length - 1; i >= 0; i--) {
    if (xp >= LEAGUES[i].minXp) return LEAGUES[i];
  }
  return LEAGUES[0];
}
