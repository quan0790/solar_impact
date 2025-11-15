import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";

export default js.configs.recommended({
  languageOptions: {
    globals: {
      ...globals.browser,
      ...globals.node,
    },
    ecmaVersion: 2024,
    sourceType: "module",
  },
  plugins: {
    "react-hooks": reactHooks,
    "react-refresh": reactRefresh,
  },
  rules: {
    "react-hooks/rules-of-hooks": "error", // Checks rules of hooks
    "react-hooks/exhaustive-deps": "warn", // Checks effect dependencies
    "react-refresh/only-export-components": "warn", // React Refresh rule
    "no-unused-vars": ["warn", { "varsIgnorePattern": "^_" }], // Ignore _unused
  },
});
