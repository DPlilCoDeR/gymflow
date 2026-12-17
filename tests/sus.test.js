const { calcularSUS } = require('../scripts/sus');
describe('Càlcul del qüestionari SUS', () => {
  test('respostes perfectes donen 100', () => {
    expect(calcularSUS([5, 1, 5, 1, 5, 1, 5, 1, 5, 1])).toBe(100);
  });
  test('respostes neutres donen 50', () => {
    expect(calcularSUS([3, 3, 3, 3, 3, 3, 3, 3, 3, 3])).toBe(50);
});
  test('un cas real es calcula correctament', () => {
    expect(calcularSUS([4, 2, 4, 1, 5, 2, 4, 2, 4, 3])).toBe(77.5);
});
  test('rebutja respostes incompletes o fora de rang', () => {
    expect(() => calcularSUS([4, 2, 4])).toThrow();
    expect(() => calcularSUS([6, 1, 5, 1, 5, 1, 5, 1, 5, 1])).toThrow();
}); });
