/**
 * İdeal Kilo Hesaplama
 * Formüller: Devine, Robinson, Miller, Hamwi
 * gender: 'kadin' | 'erkek'
 * heightCm: boy (cm)
 */

export function calcIdealWeight({ gender, heightCm }) {
  const inchesOver5Feet = Math.max(0, (heightCm / 2.54) - 60);

  let devine, robinson, miller, hamwi;

  if (gender === 'erkek') {
    devine   = 50.0 + 2.3 * inchesOver5Feet;
    robinson = 52.0 + 1.9 * inchesOver5Feet;
    miller   = 56.2 + 1.41 * inchesOver5Feet;
    hamwi    = 48.0 + 2.7 * inchesOver5Feet;
  } else {
    devine   = 45.5 + 2.3 * inchesOver5Feet;
    robinson = 49.0 + 1.7 * inchesOver5Feet;
    miller   = 53.1 + 1.36 * inchesOver5Feet;
    hamwi    = 45.5 + 2.2 * inchesOver5Feet;
  }

  const avg = (devine + robinson + miller + hamwi) / 4;

  return {
    devine:   +devine.toFixed(1),
    robinson: +robinson.toFixed(1),
    miller:   +miller.toFixed(1),
    hamwi:    +hamwi.toFixed(1),
    average:  +avg.toFixed(1),
    range:    { min: +Math.min(devine, robinson, miller, hamwi).toFixed(1),
                max: +Math.max(devine, robinson, miller, hamwi).toFixed(1) },
  };
}
