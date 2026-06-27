/**
 * Günlük Protein İhtiyacı Hesaplama
 * weightKg: kilo (kg)
 * activity: 'sedanter' | 'hafif' | 'orta' | 'aktif' | 'cok_aktif'
 * goal: 'kilo_verme' | 'koruma' | 'kas_kazanma'
 */

const PROTEIN_RATIO = {
  //                  [sedanter, hafif, orta, aktif, cok_aktif]
  kilo_verme: [1.2, 1.4, 1.6, 1.8, 2.0],
  koruma:     [0.8, 1.0, 1.2, 1.4, 1.6],
  kas_kazanma:[1.6, 1.8, 2.0, 2.2, 2.4],
};

const ACTIVITY_INDEX = { sedanter: 0, hafif: 1, orta: 2, aktif: 3, cok_aktif: 4 };

export function calcProtein({ weightKg, activity = 'orta', goal = 'koruma' }) {
  const idx    = ACTIVITY_INDEX[activity] ?? 2;
  const ratios = PROTEIN_RATIO[goal] ?? PROTEIN_RATIO.koruma;
  const gPerKg = ratios[idx];
  const grams  = Math.round(weightKg * gPerKg);

  return {
    grams,
    gPerKg: +gPerKg.toFixed(1),
    calories: grams * 4,   // 1g protein = 4 kcal
  };
}
