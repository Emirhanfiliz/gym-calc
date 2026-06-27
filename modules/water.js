/**
 * Günlük Su İhtiyacı Hesaplama
 * weightKg: kilo (kg)
 * activity: 'sedanter' | 'hafif' | 'orta' | 'aktif' | 'cok_aktif'
 */

const ACTIVITY_BONUS = {
  sedanter:  0,
  hafif:     0.35,
  orta:      0.5,
  aktif:     0.75,
  cok_aktif: 1.0,
};

export function calcWater({ weightKg, activity = 'orta' }) {
  const base  = weightKg * 0.033;
  const bonus = ACTIVITY_BONUS[activity] ?? 0.5;
  const total = +(base + bonus).toFixed(2);

  return {
    liters:  total,
    glasses: Math.round(total / 0.25),   // 250 ml bardak
    ml:      Math.round(total * 1000),
  };
}
