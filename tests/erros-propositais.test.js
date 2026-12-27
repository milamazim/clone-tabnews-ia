import { describe, expect, test, vi } from "vitest";

// Arquivo temporário: existe só para provar que o CI bloqueia estes erros.
describe("erros propositais", () => {
  test("tem uma variável não usada", () => {
    const naoUsada = 1;

    expect(true).toBe(true);
  });

  test("usa um mock", () => {
    const mock = vi.fn(() => 1);

    expect(mock()).toBe(1);
  });

  test("tem um expect que nunca é executado", () => {
    [].forEach((item) => {
      expect(item).toBe(1);
    });
  });
});
