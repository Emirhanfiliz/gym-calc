/**
 * Vücut Yağ Oranı + Yağsız Vücut Kitlesi
 * Formül: US Navy
 * Erkek girdiler: height, waist, neck (cm)
 * Kadın girdiler: height, waist, neck, hip (cm)
 */

export function calcBodyFat({ gender, heightCm, waistCm, neckCm, hipCm }) {
  let fatPercent;

  if (gender === 'erkek') {
    fatPercent = 495 / (
      1.0324
      - 0.19077 * Math.log10(waistCm - neckCm)
      + 0.15456 * Math.log10(heightCm)
    ) - 450;
  } else {
    fatPercent = 495 / (
      1.29579
      - 0.35004 * Math.log10(waistCm + hipCm - neckCm)
      + 0.22100 * Math.log10(heightCm)
    ) - 450;
  }

  fatPercent = +Math.max(0, fatPercent).toFixed(1);

  return {
    fatPercent,
    category: fatCategory(fatPercent, gender),
  };
}

export function calcLeanMass(weightKg, fatPercent) {
  return +(weightKg * (1 - fatPercent / 100)).toFixed(1);
}

function fatCategory(fat, gender) {
  if (gender === 'erkek') {
    if (fat < 6)  return { label: 'Temel Yağ',       color: '#3B82F6' };
    if (fat < 14) return { label: 'Atletik',          color: '#22C55E' };
    if (fat < 18) return { label: 'Fitness',          color: '#84CC16' };
    if (fat < 25) return { label: 'Kabul Edilebilir', color: '#F59E0B' };
                   return { label: 'Obez',             color: '#EF4444' };
  } else {
    if (fat < 14) return { label: 'Temel Yağ',       color: '#3B82F6' };
    if (fat < 21) return { label: 'Atletik',          color: '#22C55E' };
    if (fat < 25) return { label: 'Fitness',          color: '#84CC16' };
    if (fat < 32) return { label: 'Kabul Edilebilir', color: '#F59E0B' };
                   return { label: 'Obez',             color: '#EF4444' };
  }
}
