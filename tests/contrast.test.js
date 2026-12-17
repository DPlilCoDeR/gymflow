const tokens = require("../docs/disseny/tokens.json");

// Helper: extrae el hex de un token de Figma
const h = (t) => t.$value.hex;

// Mapa de roles semánticos → tokens reales de GymFlow
const rol = {
  // Acció primària (botó principal)
  primary: h(tokens.marca.selva),
  onPrimary: h(tokens.marca.marfil), // "text sobre selva"

  // Acció secundària (accent àmbar)
  secondary: h(tokens.marca["ambar-jaguar"]),
  onSecondary: h(tokens.marca.tinta), // "text sobre àmbar"

  // Superfícies i text
  surface: h(tokens.superficie.blanco),
  onSurface: h(tokens.marca.tinta),
  onSurfaceAlt: h(tokens.texto.secundario),

  // Estats
  error: h(tokens.estado.error),
  onError: h(tokens.superficie.blanco),
  success: h(tokens.estado.exito),
  warning: h(tokens.estado.aviso),

  // Bordes
  outline: h(tokens.borde.control),
};

// Lluminància relativa d'un color (fórmula WCAG)
function lluminancia(hex) {
  const [r, g, b] = hex
    .replace("#", "")
    .match(/.{2}/g)
    .map((c) => parseInt(c, 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// Ràtio de contrast entre dos colors (1:1 a 21:1)
function contrast(hex1, hex2) {
  const [clar, fosc] = [lluminancia(hex1), lluminancia(hex2)].sort(
    (a, b) => b - a,
  );
  return (clar + 0.05) / (fosc + 0.05);
}

describe("Contrast de la paleta de GymFlow (WCAG 2.2 AA)", () => {
  test.each([
    // Text normal (1.4.3) → 4.5:1
    ["onPrimary", "primary", 4.5],
    ["onSecondary", "secondary", 4.5],
    ["onSurface", "surface", 4.5],
    ["onSurfaceAlt", "surface", 4.5],
    ["onError", "error", 4.5],

    // Components no textuals i text gran (1.4.11) → 3:1
    ["primary", "surface", 3],
    ["outline", "surface", 3],
    ["success", "surface", 3],
    ["warning", "surface", 3],
    ["error", "surface", 3],
  ])("%s sobre %s >= %d:1", (davant, fons, minim) => {
    const ratio = contrast(rol[davant], rol[fons]);
    expect(ratio).toBeGreaterThanOrEqual(minim);
  });
});