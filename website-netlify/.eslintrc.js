/**
 * ESLint config for the Maxton Autoz dealership website.
 *
 * Uses Next.js's core-web-vitals defaults and adds:
 *   - no-unused-vars (TypeScript variant)
 *   - prefer-const
 * The .next build artefacts are excluded.
 */
module.exports = {
  root: true,
  extends: ["next/core-web-vitals"],
  ignorePatterns: [".next/", "node_modules/"],
  rules: {
    "prefer-const": "warn",
    "no-unused-vars": "off",
    "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
    "@typescript-eslint/no-explicit-any": "off",
    "react/no-unescaped-entities": "off",
  },
};
