import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import vitest from "@vitest/eslint-plugin";

const noMocksMessage =
  "Não use mocks: os testes devem acessar o servidor e o Postgres de verdade (veja o AGENTS.md).";

const eslintConfig = defineConfig([
  ...nextVitals,
  {
    files: ["**/*.{js,jsx,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  {
    files: ["tests/**"],
    plugins: { vitest },
    extends: [vitest.configs.recommended],
    rules: {
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          mock: noMocksMessage,
          doMock: noMocksMessage,
          importMock: noMocksMessage,
          mockObject: noMocksMessage,
          fn: noMocksMessage,
          spyOn: noMocksMessage,
          stubGlobal: noMocksMessage,
        },
      ],
    },
  },
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
