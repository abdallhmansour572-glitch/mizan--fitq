export const DEFAULT_FOODS_DB = [
  // ألبان وأجبان وبيض
  { id: 'milk_full_250', name: 'حليب كامل الدسم', unit: 'كوب (250 مل)', category: 'dairy', cal: 155, p: 8, c: 12, f: 8.5 },
  { id: 'milk_low_250', name: 'حليب قليل الدسم', unit: 'كوب (250 مل)', category: 'dairy', cal: 115, p: 8.5, c: 12.5, f: 3.2 },
  { id: 'yogurt_plain', name: 'لبن زبادي طبيعي', unit: 'علبة صغيرة (170غ)', category: 'dairy', cal: 105, p: 6.5, c: 8, f: 5 },
  { id: 'labneh_1', name: 'لبنة', unit: 'ملعقة كبيرة (30غ)', category: 'dairy', cal: 45, p: 2.5, c: 1.5, f: 3.2 },
  { id: 'white_cheese_1', name: 'جبنة بيضاء قابلة للدهن', unit: 'ملعقة كبيرة (20غ)', category: 'dairy', cal: 50, p: 2, c: 1, f: 4.5 },
  { id: 'feta_cheese_30', name: 'جبنة فيتا بيضاء', unit: '30 غرام', category: 'dairy', cal: 75, p: 4.2, c: 1.2, f: 6 },
  { id: 'cheddar_slice', name: 'شريحة جبن شيدر', unit: 'شريحة واحدة (20غ)', category: 'dairy', cal: 80, p: 5, c: 0.5, f: 6.5 },
  { id: 'cottage_cheese_100', name: 'جبنة قريش / ريكوتا لايت', unit: '100 غرام', category: 'dairy', cal: 100, p: 11, c: 4, f: 4.3 },
  { id: 'egg_boiled_1', name: 'بيضة مسلوقة', unit: 'بيضة كبيرة', category: 'dairy', cal: 78, p: 6.3, c: 0.6, f: 5.3 },
  { id: 'egg_fried_oil', name: 'بيضة مقلية بزيت قليل', unit: 'بيضة كبيرة', category: 'dairy', cal: 115, p: 6.3, c: 0.6, f: 9.5 },
  { id: 'egg_white_1', name: 'بياض بيضة واحدة', unit: 'بياض بيضة', category: 'dairy', cal: 17, p: 3.6, c: 0.2, f: 0.1 },

  // لحوم ودواجن وأسماك
  { id: 'chicken_breast_100', name: 'صدر دجاج مشوي (بدون جلد)', unit: '100 غرام', category: 'protein', cal: 165, p: 31, c: 0, f: 3.6 },
  { id: 'chicken_thigh_100', name: 'فخذ دجاج مشوي (بدون جلد)', unit: '100 غرام', category: 'protein', cal: 205, p: 25, c: 0, f: 11 },
  { id: 'chicken_shawarma_100', name: 'شاورما دجاج (لحم فقط)', unit: '100 غرام', category: 'protein', cal: 190, p: 24, c: 2, f: 9.5 },
  { id: 'turkey_slice_1', name: 'شريحة تيركي مدخن', unit: 'شريحة واحدة (25غ)', category: 'protein', cal: 30, p: 5, c: 0.5, f: 0.8 },
  { id: 'beef_lean_100', name: 'لحم بقري هبر مشوي', unit: '100 غرام', category: 'protein', cal: 215, p: 28, c: 0, f: 11 },
  { id: 'beef_minced_100', name: 'لحم مفروم مطبوخ (متوسط الدهن)', unit: '100 غرام', category: 'protein', cal: 250, p: 26, c: 0, f: 16 },
  { id: 'tuna_water_100', name: 'تونة مصفاة بالماء', unit: '100 غرام مصفى', category: 'protein', cal: 115, p: 25, c: 0, f: 1 },
  { id: 'tuna_oil_100', name: 'تونة بالزيت مصفاة', unit: '100 غرام مصفى', category: 'protein', cal: 195, p: 27, c: 0, f: 9 },
  { id: 'salmon_100', name: 'سلمون مشوي أو مطبوخ', unit: '100 غرام', category: 'protein', cal: 208, p: 22, c: 0, f: 13 },
  { id: 'white_fish_100', name: 'سمك أبيض فيليه مشوي', unit: '100 غرام', category: 'protein', cal: 130, p: 26, c: 0, f: 2.2 },

  // خبز وحبوب وأرز
  { id: 'toast_brown_1', name: 'توست أسمر', unit: 'شريحة واحدة', category: 'carbs', cal: 75, p: 3, c: 13, f: 1 },
  { id: 'toast_white_1', name: 'توست أبيض', unit: 'شريحة واحدة', category: 'carbs', cal: 80, p: 2.5, c: 14, f: 1.2 },
  { id: 'pita_brown_half', name: 'خبز عربي أسمر', unit: 'نصف رغيف متوسط', category: 'carbs', cal: 110, p: 4, c: 22, f: 0.8 },
  { id: 'pita_white_half', name: 'خبز عربي أبيض', unit: 'نصف رغيف متوسط', category: 'carbs', cal: 120, p: 3.5, c: 24, f: 0.7 },
  { id: 'rice_white_100', name: 'أرز أبيض مطبوخ', unit: '100 غرام', category: 'carbs', cal: 130, p: 2.7, c: 28, f: 0.3 },
  { id: 'rice_brown_100', name: 'أرز بني مطبوخ', unit: '100 غرام', category: 'carbs', cal: 112, p: 2.6, c: 23.5, f: 0.9 },
  { id: 'oats_dry_50', name: 'شوفان حب كامل', unit: '50 غرام (نصف كوب جاف)', category: 'carbs', cal: 190, p: 6.5, c: 33, f: 3.5 },
  { id: 'pasta_cooked_100', name: 'معكرونة مسلوقة', unit: '100 غرام', category: 'carbs', cal: 135, p: 5, c: 26, f: 0.9 },
  { id: 'potato_boiled_100', name: 'بطاطس مسلوقة', unit: '100 غرام', category: 'carbs', cal: 87, p: 1.9, c: 20, f: 0.1 },
  { id: 'potato_baked_100', name: 'بطاطس مشوية بالفرن', unit: '100 غرام', category: 'carbs', cal: 95, p: 2.1, c: 21.5, f: 0.2 },

  // بقوليات ومكسرات
  { id: 'lentil_soup_cup', name: 'شوربة عدس', unit: 'كوب (240 مل)', category: 'legumes', cal: 180, p: 11, c: 28, f: 2.5 },
  { id: 'chickpeas_100', name: 'حمص مسلوق', unit: '100 غرام', category: 'legumes', cal: 164, p: 8.9, c: 27.4, f: 2.6 },
  { id: 'ful_100', name: 'فول مدمس مطبوخ', unit: '100 غرام', category: 'legumes', cal: 110, p: 7.6, c: 19.6, f: 0.4 },
  { id: 'hummus_tbsp', name: 'حمص بالطحينة', unit: 'ملعقة كبيرة (25غ)', category: 'legumes', cal: 45, p: 1.8, c: 3.8, f: 2.6 },
  { id: 'almonds_20', name: 'لوز نيء', unit: '20 غرام (حوالي 15 حبة)', category: 'legumes', cal: 116, p: 4.2, c: 4.3, f: 10 },
  { id: 'walnuts_20', name: 'جوز عين الجمل', unit: '20 غرام', category: 'legumes', cal: 130, p: 3, c: 2.8, f: 13 },
  { id: 'peanut_butter_tbsp', name: 'زبدة الفول السوداني الطبيعية', unit: 'ملعقة كبيرة (16غ)', category: 'legumes', cal: 95, p: 4, c: 3.2, f: 8 },

  // أكلات عربية ومنزلية
  { id: 'molokhia_cup', name: 'ملوخية مطبوخة', unit: 'كوب (200غ)', category: 'arabic', cal: 110, p: 5.5, c: 12, f: 4.5 },
  { id: 'kabsa_rice_meat', name: 'كبسة لحم أو دجاج (حصة متوسطة)', unit: 'صحن متوسط (300غ)', category: 'arabic', cal: 460, p: 27, c: 46, f: 18 },
  { id: 'falafel_piece', name: 'فلافل مقلية', unit: 'حبة واحدة متوسطة (30غ)', category: 'arabic', cal: 75, p: 3, c: 8, f: 3.5 },
  { id: 'fattoush_bowl', name: 'فتوش (بدون خبز مقلي كثير)', unit: 'صحن متوسط', category: 'arabic', cal: 140, p: 3, c: 16, f: 7 },
  { id: 'tabbouleh_bowl', name: 'تبولة', unit: 'صحن متوسط (150غ)', category: 'arabic', cal: 155, p: 3.5, c: 18, f: 7.5 },
  { id: 'shakshuka_serving', name: 'شكشوكة (بيضتين مع طماطم)', unit: 'حصة واحدة', category: 'arabic', cal: 230, p: 14, c: 11, f: 14.5 },

  // سكريات ومشروبات
  { id: 'halawa_tbsp', name: 'حلاوة طحينية', unit: 'ملعقة كبيرة (20غ)', category: 'sweets', cal: 95, p: 2.5, c: 10, f: 5.2 },
  { id: 'strawberry_jam_tbsp', name: 'مربى فراولة', unit: 'ملعقة كبيرة (20غ)', category: 'sweets', cal: 50, p: 0.1, c: 13, f: 0 },
  { id: 'honey_tsp', name: 'عسل طبيعي', unit: 'ملعقة صغيرة (7غ)', category: 'sweets', cal: 21, p: 0, c: 5.8, f: 0 },
  { id: 'dates_3', name: 'تمر', unit: '3 حبات متوسطة', category: 'sweets', cal: 66, p: 0.6, c: 18, f: 0.1 },
  { id: 'dark_choc_20', name: 'شوكولاتة داكنة (70%+)', unit: '20 غرام', category: 'sweets', cal: 120, p: 1.6, c: 9, f: 8.5 },
  { id: 'green_tea_cup', name: 'شاي أخضر بدون سكر', unit: 'كوب', category: 'sweets', cal: 2, p: 0, c: 0.5, f: 0 },
  { id: 'black_coffee_cup', name: 'قهوة سوداء / أمريكانو بدون سكر', unit: 'كوب', category: 'sweets', cal: 5, p: 0.3, c: 0, f: 0 },
  { id: 'arabic_coffee_finjan', name: 'قهوة عربية', unit: 'فنجان (50 مل)', category: 'sweets', cal: 2, p: 0, c: 0, f: 0 }
];

export function scaleFood(food, qty = 1) {
  const factor = Math.max(0, Number(qty) || 0);
  const round1 = (v) => Math.round((Number(v) || 0) * factor * 10) / 10;
  return {
    cal: Math.round((Number(food?.cal) || 0) * factor),
    p: round1(food?.p),
    c: round1(food?.c),
    f: round1(food?.f)
  };
}

export function filterFoods(foods, { query = '', category = 'all' } = {}) {
  const q = query.trim().toLowerCase();
  return foods.filter((item) => {
    const matchCategory = category === 'all' || item.category === category;
    const matchQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      (item.unit && item.unit.toLowerCase().includes(q));
    return matchCategory && matchQuery;
  });
}
