/**
 * BMI — Vücut Kitle İndeksi
 */

export function calcBMI(weightKg, heightCm) {
  const h = heightCm / 100;
  return +(weightKg / (h * h)).toFixed(1);
}

export function bmiCategory(bmi) {
  if (bmi < 18.5) return { label: 'Zayıf',        color: '#3B82F6' };
  if (bmi < 25)   return { label: 'Normal',        color: '#22C55E' };
  if (bmi < 30)   return { label: 'Fazla Kilolu',  color: '#F59E0B' };
  if (bmi < 35)   return { label: 'Obez (I)',      color: '#EF4444' };
  if (bmi < 40)   return { label: 'Obez (II)',     color: '#DC2626' };
                   return { label: 'Aşırı Obez',   color: '#991B1B' };
}

/**
 * @param {number} weightKg
 * @param {number} heightCm
 * @returns {{ bmi: number, category: { label: string, color: string } }}
 */
export function bmi(weightKg, heightCm) {
  const value = calcBMI(weightKg, heightCm);
  return { bmi: value, category: bmiCategory(value) };
}
