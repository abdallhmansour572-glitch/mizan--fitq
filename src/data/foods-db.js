export const DEFAULT_FOODS_DB = [
  { id: 'toast_brown', name: 'توست أسمر', unit: 'شريحة واحدة', category: 'carbs', cal: 75, p: 3, c: 13, f: 1 },
  { id: 'turkey_slice', name: 'شريحة تيركي مدخن', unit: 'شريحة واحدة (25غ)', category: 'protein', cal: 30, p: 5, c: 0.5, f: 0.8 },
  { id: 'white_cheese', name: 'جبنة بيضاء قابلة للدهن', unit: 'ملعقة كبيرة (20غ)', category: 'dairy', cal: 50, p: 2, c: 1, f: 4.5 },
  { id: 'egg_boiled', name: 'بيض مسلوق', unit: 'بيضة كبيرة', category: 'dairy', cal: 78, p: 6.3, c: 0.6, f: 5.3 },
  { id: 'chicken_breast', name: 'صدر دجاج مشوي', unit: '100 غرام', category: 'protein', cal: 165, p: 31, c: 0, f: 3.6 },
  { id: 'rice_white', name: 'أرز أبيض مطبوخ', unit: '100 غرام', category: 'carbs', cal: 130, p: 2.7, c: 28, f: 0.3 },
  { id: 'lentil_soup', name: 'شوربة عدس', unit: 'كوب (240 مل)', category: 'legumes', cal: 180, p: 11, c: 28, f: 2.5 },
  { id: 'labneh', name: 'لبنة', unit: 'ملعقة كبيرة (30غ)', category: 'dairy', cal: 45, p: 2.5, c: 1.5, f: 3.2 },
  { id: 'halawa', name: 'حلاوة طحينية', unit: 'ملعقة كبيرة (20غ)', category: 'sweets', cal: 95, p: 2.5, c: 10, f: 5.2 },
  { id: 'strawberry_jam', name: 'مربى فراولة', unit: 'ملعقة كبيرة (20غ)', category: 'sweets', cal: 50, p: 0.1, c: 13, f: 0 },
  { id: 'green_tea', name: 'شاي أخضر بدون سكر', unit: 'كوب', category: 'sweets', cal: 2, p: 0, c: 0.5, f: 0 }
];

export function filterFoods(foods, { query = '', category = 'all' } = {}) {
  const q = query.trim().toLowerCase();
  return foods.filter((item) => {
    const matchCategory = category === 'all' || item.category === category;
    const matchQuery = !q || item.name.toLowerCase().includes(q) || (item.unit && item.unit.toLowerCase().includes(q));
    return matchCategory && matchQuery;
  });
}
