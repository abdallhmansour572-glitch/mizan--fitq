export function calculateRecommendedTargets({ sex = 'male', age = 21, heightCm = 174, weightKg = 85, goalMode = 'recomp' }) {
  const w = Math.max(35, Number(weightKg) || 85);
  const h = Math.max(120, Number(heightCm) || 174);
  const a = Math.max(14, Number(age) || 21);

  const bmr = sex === 'female'
    ? 10 * w + 6.25 * h - 5 * a - 161
    : 10 * w + 6.25 * h - 5 * a + 5;

  const tdee = bmr * 1.35;

  let calories = Math.round(tdee);
  let protein = Math.round(w * 1.6);
  let fat = Math.round((calories * 0.28) / 9);

  if (goalMode === 'recomp') {
    calories = Math.round(tdee - 300);
    protein = Math.round(w * 1.75);
  } else if (goalMode === 'cut') {
    calories = Math.round(tdee - 480);
    protein = Math.round(w * 1.8);
  } else if (goalMode === 'lean_bulk') {
    calories = Math.round(tdee + 220);
    protein = Math.round(w * 1.7);
  }

  calories = Math.max(1350, calories);
  fat = Math.max(45, fat);
  const carbs = Math.max(60, Math.round((calories - (protein * 4 + fat * 9)) / 4));

  return { calories, protein, carbs, fat };
}

export function computeBodyDelta(current, previous, unit = '', lowerIsBetter = false) {
  if (current == null || previous == null) return null;
  const diff = Number((Number(current) - Number(previous)).toFixed(1));
  if (diff === 0) return { text: 'ثابت', tone: 'neutral' };
  const sign = diff > 0 ? '+' : '';
  const good = lowerIsBetter ? diff < 0 : diff > 0;
  return {
    text: `${sign}${diff}${unit}`,
    tone: good ? 'good' : 'warn'
  };
}

export function buildBodyInsights(scans = []) {
  if (scans.length < 2) {
    return 'أدخل فحصين أو أكثر لظهور تحليل معدل التغير والمسار.';
  }
  const first = scans[0];
  const latest = scans[scans.length - 1];
  const weightChange = Number((latest.weight - first.weight).toFixed(1));
  const muscleChange =
    latest.muscle != null && first.muscle != null
      ? Number((latest.muscle - first.muscle).toFixed(1))
      : null;
  const fatChange =
    latest.fatPct != null && first.fatPct != null
      ? Number((latest.fatPct - first.fatPct).toFixed(1))
      : null;

  const parts = [`من ${first.date} إلى ${latest.date}: تغير الوزن ${weightChange > 0 ? '+' : ''}${weightChange} كغم`];
  if (muscleChange != null) parts.push(`والعضل SMM ${muscleChange > 0 ? '+' : ''}${muscleChange} كغم`);
  if (fatChange != null) parts.push(`والدهون ${fatChange > 0 ? '+' : ''}${fatChange}%`);

  return `${parts.join('، ')}.`;
}

export function buildChartSeries(scans = []) {
  return {
    labels: scans.map((s) => s.date),
    weight: scans.map((s) => s.weight ?? null),
    muscle: scans.map((s) => s.muscle ?? null),
    fatPct: scans.map((s) => s.fatPct ?? null)
  };
}
