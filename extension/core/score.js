// Puntuación de la configuración. Mide ajustes, no anonimato.
// Solo cuentan las comprobaciones recomendadas que existen en este navegador.

export function computeScore(results) {
  let total = 0;
  let earned = 0;
  let pending = 0;
  let done = 0;
  for (const result of results) {
    if (!result.available || result.level !== 'recommended') continue;
    total += result.weight;
    if (result.ok) {
      earned += result.weight;
      done += 1;
    } else {
      pending += 1;
    }
  }
  const score = total === 0 ? 0 : Math.round((earned / total) * 100);
  return { score, done, pending, count: done + pending, grade: gradeFor(score) };
}

export function gradeFor(score) {
  if (score >= 90) return 'high';
  if (score >= 60) return 'medium';
  return 'low';
}
