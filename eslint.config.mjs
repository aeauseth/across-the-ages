import js from "@eslint/js";
import globals from "globals";
import eslintConfigPrettier from "eslint-config-prettier";

export default [
  {
    files: ["**/*.js", "**/*.mjs"],
    ignores: ["node_modules/**"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
      globals: {
        ...globals.browser,
        ...globals.node,
        ActiveEffect: "readonly",
        canvas: "readonly",
        ChatMessage: "readonly",
        Combat: "readonly",
        Combatant: "readonly",
        CONFIG: "readonly",
        CONST: "readonly",
        foundry: "readonly",
        fromUuid: "readonly",
        fromUuidSync: "readonly",
        game: "readonly",
        getDocumentClass: "readonly",
        Handlebars: "readonly",
        Hooks: "readonly",
        Roll: "readonly",
        Scene: "readonly",
        ui: "readonly",
        User: "readonly",
      },
    },
  },
  js.configs.recommended,
  {
    rules: {
      "no-use-before-define": [
        "error",
        {
          functions: false,
          classes: true,
          variables: true,
          allowNamedExports: true,
        },
      ],
    },
  },
  eslintConfigPrettier,
];
