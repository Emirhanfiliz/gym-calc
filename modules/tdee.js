/**
 * Günlük Kalori İhtiyacı (TDEE)
 * BMR: Mifflin-St Jeor formülü
 * gender: 'kadin' | 'erkek'
 * activity: 'sedanter' | 'hafif' | 'orta' | 'aktif' | 'cok_aktif'
 */

const ACTIVITY = {
  sedanter:   { factor: 1.2,   label: 'Hareketsiz (masa başı)' },
  hafif:      { factor: 1.375, label: 'Hafif aktif (haftada 1-3 gün)' },
  orta:       { factor: 1.55,  label: 'Orta aktif (haftada 3-5 gün)' },
  aktif:      { factor: 1.725, label: 'Çok aktif (haftada 6-7 gün)' },
  cok_aktif:  { factor: 1.9,   label: 'Ekstra aktif (günde 2 antrenman)' },
};

export function calcBMR({ gender, weightKg, heightCm, age }) {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  return +(gender === 'erkek' ? base + 5 : base - 161).toFixed(0);
}

export function calcTDEE({ gender, weightKg, heightCm, age, activity }) {
  const bmr  = calcBMR({ gender, weightKg, heightCm, age });
  const act  = ACTIVITY[activity] ?? ACTIVITY.orta;
  const tdee = Math.round(bmr * act.factor);

  return {
    bmr,
    tdee,
    activityLabel: act.label,
    goals: {
      kaybetme:  Math.round(tdee * 0.8),
      koruma:    tdee,
      kazanma:   Math.round(tdee * 1.15),
    },
  };
}

export { ACTIVITY };
