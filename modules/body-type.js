/**
 * Vücut Tipi Hesaplama
 * Girdiler: cinsiyet ('kadin'|'erkek'), göğüs, bel, üst kalça, kalça (cm)
 */

export function calcBodyType({ gender, chest, waist, highHip, hip }) {
  const WHR = +(waist / hip).toFixed(2);
  const SHR = +(chest / hip).toFixed(2);
  const WSR = +(waist / chest).toFixed(2);

  const shape = gender === 'erkek'
    ? getShapeMale(SHR, WSR, WHR)
    : getShapeFemale(SHR, WSR, WHR);

  return { WHR, SHR, WSR, shape };
}

function getShapeFemale(SHR, WSR, WHR) {
  // Kum Saati: göğüs ≈ kalça, bel belirgin dar
  if (SHR >= 0.90 && SHR <= 1.10 && WSR < 0.75)
    return { name: 'Kum Saati', desc: 'Göğüs ve kalça orantılı, bel belirgin dar.', icon: '⧖' };

  // Üçgen (Armut): kalça göğüsten geniş
  if (SHR < 0.88)
    return { name: 'Üçgen (Armut)', desc: 'Kalça çevreniz göğüs çevrenizden daha geniş, alt vücut belirgin.', icon: '▽' };

  // Ters Üçgen: göğüs kalçadan belirgin geniş
  if (SHR > 1.12)
    return { name: 'Ters Üçgen', desc: 'Omuz/göğüs bölgesi kalçadan belirgin geniş.', icon: '△' };

  // Elma: bel kalçaya yakın
  if (WHR >= 0.85)
    return { name: 'Elma', desc: 'Bel bölgesi ön plana çıkar, üst vücut daha dolgun.', icon: '◯' };

  // Dikdörtgen
  return { name: 'Dikdörtgen', desc: 'Göğüs, bel ve kalça birbirine yakın orantılarda.', icon: '▭' };
}

function getShapeMale(SHR, WSR, WHR) {
  if (SHR > 1.15 && WSR < 0.80)
    return { name: 'Ters Üçgen (V)', desc: 'Omuz/göğüs belirgin geniş, bel dar — ideal atletik form.', icon: '△' };

  if (WHR >= 0.90)
    return { name: 'Elma', desc: 'Bel bölgesi ön plana çıkar.', icon: '◯' };

  if (SHR >= 0.95 && SHR <= 1.15 && WSR < 0.85)
    return { name: 'Kum Saati', desc: 'Üst ve alt vücut dengeli, bel dar.', icon: '⧖' };

  return { name: 'Dikdörtgen', desc: 'Göğüs, bel ve kalça birbirine yakın orantılarda.', icon: '▭' };
}
