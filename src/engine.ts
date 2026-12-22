export const themes = [
  "Getting started",
  "Reliability",
  "Pricing",
  "Collaboration",
  "Reporting",
];
export const anchors = [
  "onboarding setup confusing tutorial signup first steps",
  "slow crash freezes loading bugs timeout",
  "expensive price pricing subscription billing cost plan",
  "team share invite permission colleagues collaboration",
  "export csv dashboard report analytics download",
];
export const sample = [
  "The setup tutorial is confusing",
  "Inviting colleagues to my team takes forever",
  "The dashboard freezes when loading",
  "The app is slow and sometimes crashes",
  "Please add CSV export for reports",
  "I cannot share with my team",
  "The subscription price is expensive",
  "I got stuck during signup",
  "The dashboard freezes when loading",
  "Could we get a dark theme?",
].join("\n");
export function lexical(lines: string[]) {
  const tokens = (s: string) => s.toLowerCase().match(/[a-z]{3,}/g) ?? [];
  const vocab = [...new Set(lines.flatMap(tokens))];
  return lines.map((s) => {
    const words = new Set(tokens(s));
    return vocab.map((w) => +words.has(w) / Math.sqrt(words.size || 1));
  });
}
export function group(notes: string[], vectors: number[][], min: number) {
  const bins = [...themes, "Needs review"].map((name, i) => ({
    name,
    notes: [] as { text: string; score: number }[],
    effort: [3, 5, 2, 3, 2, 1][i],
  }));
  notes.forEach((text, i) => {
    const sims = anchors.map((_, j) =>
      vectors[j].reduce(
        (sum, v, k) => sum + v * vectors[i + anchors.length][k],
        0,
      ),
    );
    const score = Math.max(...sims);
    bins[
      score >= min && score > 0 ? sims.indexOf(score) : themes.length
    ].notes.push({ text, score });
  });
  return bins;
}
export function unique(text: string) {
  return [
    ...new Map(
      text
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean)
        .map((s) => [s.toLowerCase(), s]),
    ).values(),
  ];
}
