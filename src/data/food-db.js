export const DEFAULT_FOODS_DB = [
  // ألبان وأجبان وبيض
  { id: 'f1', name: 'بيضة مسلوقة كاملة (متوسطة ~50غ)', category: 'dairy', unit: 'حبة', cal: 72, p: 6.3, c: 0.4, f: 4.8 },
  { id: 'f2', name: 'بيضة مقلية بملعقة صغيرة زيت/سمن', category: 'dairy', unit: 'حبة', cal: 110, p: 6.3, c: 0.4, f: 8.8 },
  { id: 'f3', name: 'بياض بيضة واحدة', category: 'dairy', unit: 'حبة', cal: 17, p: 3.6, c: 0.2, f: 0.1 },
  { id: 'f4', name: 'حليب كامل الدسم', category: 'dairy', unit: 'كوب (240 مل)', cal: 149, p: 7.7, c: 11.7, f: 8.0 },
  { id: 'f5', name: 'حليب قليل الدسم (1% - 2%)', category: 'dairy', unit: 'كوب (240 مل)', cal: 115, p: 8.2, c: 12.2, f: 3.5 },
  { id: 'f6', name: 'لبن زبادي كامل الدسم', category: 'dairy', unit: 'كوب (200غ)', cal: 130, p: 7.5, c: 9.5, f: 6.5 },
  { id: 'f7', name: 'لبن زبادي قليل الدسم / يوناني', category: 'dairy', unit: 'كوب (170غ)', cal: 100, p: 15.0, c: 6.0, f: 1.5 },
  { id: 'f8', name: 'لبنة عادية', category: 'dairy', unit: 'ملعقة كبيرة (25غ)', cal: 55, p: 2.5, c: 1.5, f: 4.3 },
  { id: 'f9', name: 'جبنة دهان بيضاء (كريمية)', category: 'dairy', unit: 'ملعقة صغيرة (12غ)', cal: 32, p: 1.2, c: 0.6, f: 2.8 },
  { id: 'f10', name: 'جبنة بيضاء نابلسية / بلدية', category: 'dairy', unit: '30غ', cal: 85, p: 5.5, c: 1.0, f: 6.5 },
  { id: 'f11', name: 'جبنة قريش أو لايت', category: 'dairy', unit: '100غ', cal: 98, p: 12.5, c: 3.4, f: 3.5 },
  { id: 'f12', name: 'جبنة حلوم مشوية أو مقلية خفيف', category: 'dairy', unit: 'شريحتان (~60غ)', cal: 190, p: 13.0, c: 1.5, f: 14.5 },

  // لحوم ودواجن وأسماك
  { id: 'f13', name: 'صدر دجاج مشوي أو مسلوق (بدون جلد)', category: 'protein', unit: '100غ مطبوخ', cal: 165, p: 31.0, c: 0.0, f: 3.6 },
  { id: 'f14', name: 'فخذ أو ورك دجاج مطبوخ (بدون جلد)', category: 'protein', unit: '100غ مطبوخ', cal: 205, p: 25.0, c: 0.0, f: 11.0 },
  { id: 'f15', name: 'دجاج مطبوخ مع الجلد (طبخ منزلي)', category: 'protein', unit: '100غ', cal: 245, p: 24.0, c: 0.0, f: 15.5 },
  { id: 'f16', name: 'شرائح تيركي (ديك رومي مدخن/مقطع)', category: 'protein', unit: '3 شرائح (~50غ)', cal: 60, p: 10.5, c: 1.5, f: 1.5 },
  { id: 'f17', name: 'لحم بقري أو غنم هبر مطبوخ', category: 'protein', unit: '100غ', cal: 250, p: 26.0, c: 0.0, f: 15.5 },
  { id: 'f18', name: 'تونة مصفاة من الزيت أو بالماء', category: 'protein', unit: '100غ مصفى', cal: 125, p: 26.0, c: 0.0, f: 1.5 },
  { id: 'f19', name: 'تونة بالزيت النباتي', category: 'protein', unit: '100غ مصفى', cal: 195, p: 24.0, c: 0.0, f: 10.5 },
  { id: 'f20', name: 'سمك مشوي أو فيليه', category: 'protein', unit: '100غ', cal: 180, p: 24.0, c: 0.0, f: 8.5 },
  { id: 'f21', name: 'شيش طاووق مشوي (صدر دجاج متبل)', category: 'protein', unit: 'سيخ واحد (~120غ)', cal: 195, p: 29.0, c: 2.0, f: 7.5 },
  { id: 'f22', name: 'كباب لحم أو كفتة مشوية', category: 'protein', unit: 'سيخ واحد (~100غ)', cal: 255, p: 21.0, c: 3.0, f: 17.5 },

  // خبز وحبوب وأرز
  { id: 'f23', name: 'توست أسمر / حبوب كاملة', category: 'carbs', unit: 'شريحة واحدة (~30غ)', cal: 75, p: 3.5, c: 13.5, f: 1.0 },
  { id: 'f24', name: 'توست أبيض', category: 'carbs', unit: 'شريحة واحدة (~28غ)', cal: 78, p: 2.5, c: 14.5, f: 1.0 },
  { id: 'f25', name: 'خبز عربي / صاج أو مشروح', category: 'carbs', unit: 'نصف رغيف (~45غ)', cal: 120, p: 4.0, c: 24.5, f: 0.6 },
  { id: 'f26', name: 'خبز بر / أسمر بلدي', category: 'carbs', unit: 'نصف رغيف (~45غ)', cal: 112, p: 4.5, c: 21.5, f: 0.8 },
  { id: 'f27', name: 'أرز أبيض أو بسمتي مطبوخ', category: 'carbs', unit: 'كوب (160غ)', cal: 205, p: 4.2, c: 44.5, f: 0.4 },
  { id: 'f28', name: 'أرز بني مطبوخ', category: 'carbs', unit: 'كوب (160غ)', cal: 216, p: 5.0, c: 44.8, f: 1.8 },
  { id: 'f29', name: 'معكرونة / باستا مسلوقة', category: 'carbs', unit: 'كوب (140غ)', cal: 185, p: 6.5, c: 37.0, f: 1.0 },
  { id: 'f30', name: 'شوفان جاف', category: 'carbs', unit: 'نصف كوب (40غ)', cal: 152, p: 5.5, c: 27.0, f: 2.6 },
  { id: 'f31', name: 'بطاطس مسلوقة أو مشوية', category: 'carbs', unit: 'حبة متوسطة (150غ)', cal: 115, p: 3.0, c: 26.0, f: 0.2 },
  { id: 'f32', name: 'بطاطس مقلية (فرنش فرايز)', category: 'carbs', unit: '100غ', cal: 290, p: 3.4, c: 38.0, f: 14.0 },

  // بقوليات ومكسرات
  { id: 'f33', name: 'فول مدمس مطبوخ', category: 'legumes', unit: 'نصف كوب (120غ)', cal: 132, p: 9.0, c: 23.0, f: 0.6 },
  { id: 'f34', name: 'حمص حب مسلوق', category: 'legumes', unit: 'نصف كوب (120غ)', cal: 195, p: 10.5, c: 32.0, f: 3.2 },
  { id: 'f35', name: 'عدس مطبوخ (شوربة أو حب)', category: 'legumes', unit: 'كوب (180غ)', cal: 180, p: 12.5, c: 32.0, f: 0.7 },
  { id: 'f36', name: 'شوربة عدس أصفر مطبوخة', category: 'legumes', unit: 'زبدية متوسطة (250 مل)', cal: 175, p: 10.5, c: 27.0, f: 2.5 },
  { id: 'f37', name: 'لوز أو جوز أو كاجو', category: 'legumes', unit: 'حفنة صغيرة (28غ)', cal: 168, p: 5.5, c: 6.5, f: 14.5 },
  { id: 'f38', name: 'زبدة الفول السوداني الطبيعية', category: 'legumes', unit: 'ملعقة كبيرة (16غ)', cal: 95, p: 4.0, c: 3.2, f: 8.0 },

  // أكلات عربية ومنزلية
  { id: 'f39', name: 'حمص بطحينة (متبل)', category: 'arabic', unit: 'نصف كوب (120غ)', cal: 210, p: 8.5, c: 18.0, f: 12.5 },
  { id: 'f40', name: 'متبل باذنجان بالطحينة', category: 'arabic', unit: 'نصف كوب (120غ)', cal: 145, p: 3.0, c: 11.0, f: 10.5 },
  { id: 'f41', name: 'فلافل (طعمية) متوسطة', category: 'arabic', unit: 'حبة واحدة (~35غ)', cal: 75, p: 2.8, c: 8.5, f: 3.8 },
  { id: 'f42', name: 'مجدرة برغل أو أرز بالعدس', category: 'arabic', unit: 'صحن متوسط (220غ)', cal: 310, p: 13.0, c: 52.0, f: 5.5 },
  { id: 'f43', name: 'مقلوبة باذنجان أو زهرة بالدجاج', category: 'arabic', unit: 'صحن متوسط (300غ)', cal: 430, p: 24.0, c: 48.0, f: 15.5 },
  { id: 'f44', name: 'ورق عنب باللحم المفروم والأرز', category: 'arabic', unit: '6 حبات (~160غ)', cal: 245, p: 11.0, c: 28.0, f: 9.5 },
  { id: 'f45', name: 'كوسا أو باذنجان محشي بالأرز واللحم', category: 'arabic', unit: 'حبتان (~240غ)', cal: 290, p: 14.5, c: 34.0, f: 10.5 },
  { id: 'f46', name: 'ملوخية مطبوخة (بدون أرز)', category: 'arabic', unit: 'صحن متوسط (200غ)', cal: 130, p: 8.0, c: 12.0, f: 5.5 },
  { id: 'f47', name: 'منسف أو كبسة أو أرز باللحم/الدجاج', category: 'arabic', unit: 'صحن متوسط (300غ)', cal: 490, p: 26.0, c: 52.0, f: 19.0 },
  { id: 'f48', name: 'شاورما دجاج (في خبز عربي)', category: 'arabic', unit: 'ساندويش واحد', cal: 460, p: 28.0, c: 38.0, f: 21.0 },
  { id: 'f49', name: 'منقوشة زعتر بزيت الزيتون', category: 'arabic', unit: 'منقوشة متوسطة (~130غ)', cal: 365, p: 9.0, c: 46.0, f: 16.0 },
  { id: 'f50', name: 'منقوشة جبنة', category: 'arabic', unit: 'منقوشة متوسطة (~140غ)', cal: 410, p: 17.5, c: 44.0, f: 18.0 },
  { id: 'f51', name: 'شكشوكة (بيض بالبندورة)', category: 'arabic', unit: 'صحن (بيضتان)', cal: 215, p: 14.0, c: 9.5, f: 13.5 },
  { id: 'f52', name: 'سلطة خضراء مشكلة', category: 'arabic', unit: 'صحن متوسط (150غ)', cal: 45, p: 1.5, c: 8.5, f: 0.4 },
  { id: 'f53', name: 'زيت زيتون', category: 'arabic', unit: 'ملعقة صغيرة (5 مل)', cal: 40, p: 0.0, c: 0.0, f: 4.5 },

  // سكريات وحلويات ومشروبات
  { id: 'f54', name: 'حلاوة طحينية', category: 'sweets', unit: 'ملعقة كبيرة (~22غ)', cal: 115, p: 2.6, c: 12.5, f: 6.2 },
  { id: 'f55', name: 'مربى فواكه', category: 'sweets', unit: 'ملعقة صغيرة (~12غ)', cal: 32, p: 0.0, c: 8.2, f: 0.0 },
  { id: 'f56', name: 'تمر مجدول أو سكري', category: 'sweets', unit: 'حبة واحدة (~20غ)', cal: 55, p: 0.4, c: 14.8, f: 0.1 },
  { id: 'f57', name: 'موزة متوسطة', category: 'sweets', unit: 'حبة واحدة (~118غ)', cal: 105, p: 1.3, c: 27.0, f: 0.4 },
  { id: 'f58', name: 'تفاحة متوسطة', category: 'sweets', unit: 'حبة واحدة (~180غ)', cal: 95, p: 0.5, c: 25.0, f: 0.3 },
  { id: 'f59', name: 'شاي أو قهوة أو شاي أخضر (بدون سكر)', category: 'sweets', unit: 'كوب (200 مل)', cal: 2, p: 0.1, c: 0.3, f: 0.0 },
  { id: 'f60', name: 'سكوب واي بروتين (Whey Protein)', category: 'sweets', unit: 'سكوب (~30غ)', cal: 120, p: 24.0, c: 3.0, f: 1.5 }
];

export function filterFoods(allFoods, { query = '', category = 'all' } = {}) {
  const q = query.trim().toLowerCase();
  return allFoods.filter((item) => {
    const okCategory = category === 'all' || item.category === category;
    const okText =
      !q ||
      String(item.name).toLowerCase().includes(q) ||
      String(item.unit).toLowerCase().includes(q);
    return okCategory && okText;
  });
}

export function scaleFood(food, qty = 1) {
  const factor = Math.max(0.1, Number(qty) || 1);
  return {
    name: food.name,
    qty: factor,
    cal: (Number(food.cal) || 0) * factor,
    p: (Number(food.p) || 0) * factor,
    c: (Number(food.c) || 0) * factor,
    f: (Number(food.f) || 0) * factor
  };
}
