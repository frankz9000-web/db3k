/**
 * Categoria d'età amatoriale derivata dall'anno di nascita.
 *
 * Regole FCI (categorie amatoriali):
 * M1=30-34, M2=35-39, M3=40-44, M4=45-49, M5=50-54, M6=55-59,
 * M7=60-64, M8=65-69, M9=70-74, M10=75+.
 * Sotto i 30 anni: Elite Sport (19-29), Under 23 (19-22), Junior (17-18), Giovanile.
 */

export function ageCategoryLabel(
  birthYear: number,
  refYear: number = new Date().getFullYear(),
): string {
  const age = refYear - birthYear;

  if (age >= 75) return 'Master 10';
  if (age >= 70) return 'Master 9';
  if (age >= 65) return 'Master 8';
  if (age >= 60) return 'Master 7';
  if (age >= 55) return 'Master 6';
  if (age >= 50) return 'Master 5';
  if (age >= 45) return 'Master 4';
  if (age >= 40) return 'Master 3';
  if (age >= 35) return 'Master 2';
  if (age >= 30) return 'Master 1';
  if (age >= 23) return 'Elite';
  if (age >= 19) return 'Under 23';
  if (age >= 17) return 'Junior';
  return 'Giovanile';
}

/** Età (in anni compiuti) a una data di riferimento. */
export function ageFromBirthYear(
  birthYear: number,
  refYear: number = new Date().getFullYear(),
): number {
  return refYear - birthYear;
}