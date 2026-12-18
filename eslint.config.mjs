import { defineConfig } from "eslint/config";
import eslint from "@eslint/js";
import eslintTypescript from "typescript-eslint";
import eslintPrettier from "eslint-config-prettier";
import globals from "globals";

export default defineConfig(
    { ignores: ["node_modules", "dist", "coverage", "*.mjs"] },
    eslint.configs.recommended,
    eslintTypescript.configs.strict,
    eslintPrettier,
    {
        languageOptions: { globals: globals.node },
        rules: {
            "@typescript-eslint/no-extraneous-class": "off",
            "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }]
        }
    }
);
