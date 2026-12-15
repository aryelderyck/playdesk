// Uma configuração de lint para o projeto todo.
import js from "@eslint/js";
import reactHooks from "eslint-plugin-react-hooks";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig(
  globalIgnores(["**/dist"]),
  js.configs.recommended,
  {
    files: ["server/**/*.js"],
    languageOptions: { globals: globals.node },
    // Parâmetros com "_" na frente são ignorados de propósito (ex.: errorHandler).
    rules: { "no-unused-vars": ["error", { argsIgnorePattern: "^_" }] },
  },
  {
    files: ["web/**/*.{ts,tsx}"],
    extends: [tseslint.configs.recommended, reactHooks.configs.flat.recommended],
  },
);
