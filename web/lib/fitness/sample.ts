// Entirely fictional values; never sourced from a user or external service.
export const sample = {
  weight: 182, muscle: 78, fat: 23, sleep: 7.5, steps: 8200,
  calories: 1840, calorieTarget: 2200, protein: 135, proteinTarget: 160,
  sessions: [ {day:"Mon", sets:12}, {day:"Wed",sets:16}, {day:"Fri",sets:14} ],
  weightHistory: [185,184.5,184,183,182.5,182],
};
export function progress(value: number, target: number): number {
  return target > 0 && Number.isFinite(value) && Number.isFinite(target) ? Math.max(0, Math.min(100, value / target * 100)) : 0;
}
