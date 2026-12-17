// Calcula la puntuació SUS (0-100) a partir de les 10 respostes (1-5)
function calcularSUS(respostes) {
  if (respostes.length !== 10 || respostes.some((r) => r < 1 || r > 5)) {
    throw new Error('Cal exactament 10 respostes entre 1 i 5');
  }
  const suma = respostes.reduce((total, r, i) => {
    // Preguntes senars (índex parell): r - 1 · Preguntes parells: 5 - r
    return total + (i % 2 === 0 ? r - 1 : 5 - r);
  }, 0);
  return suma * 2.5;
}
module.exports = { calcularSUS };
