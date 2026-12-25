import { defineConfig } from "eslint/config";
import eslintJs from "@eslint/js";
import eslintReact from "@eslint-react/eslint-plugin";
import globals from "globals";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";

export default defineConfig([
  {
    ignores: ["dist/**"],
  },

  {
    files: ["**/*.js", "**/*.ts", "**/*.tsx"],

    extends: [eslintJs.configs.recommended, reactRefresh.configs.vite],

    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.browser,
      },
    },
  },

  {
    files: ["**/*.js"],

    extends: [eslintReact.configs.recommended],
  },
  {
    files: ["**/*.ts", "**/*.tsx"],

    extends: [
      tseslint.configs.recommended,
      eslintReact.configs["recommended-typescript"],
    ],
  },
]);
