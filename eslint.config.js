import js from "@eslint/js";
import eslintConfigPrettier from "eslint-config-prettier";
import tseslint from "typescript-eslint";
import onlyWarn from "eslint-plugin-only-warn";
import { createTypeScriptImportResolver } from "eslint-import-resolver-typescript";
import { importX } from "eslint-plugin-import-x";
import pluginReactHooks from "eslint-plugin-react-hooks";
import pluginReact from "eslint-plugin-react";
import pluginStorybook from "eslint-plugin-storybook";

/**
 * @type {import("eslint").Linter.FlatConfig[]}
 */
const config = [
  // Base recommended configurations
  js.configs.recommended,
  eslintConfigPrettier,
  ...tseslint.configs.recommended,
  pluginReact.configs.flat.recommended,
  importX.flatConfigs.recommended,

  // Additional customizations
  {
    plugins: {
      onlyWarn,
      pluginStorybook,
      "react-hooks": pluginReactHooks,
    },
    settings: {
      // Not "detect": eslint-plugin-react 7 crashes on ESLint 10 while detecting.
      react: { version: "19" },

      "import-x/resolver-next": [createTypeScriptImportResolver()],
    },
    rules: {
      // React hooks rules
      ...pluginReactHooks.configs.recommended.rules,

      // Import rules
      "import-x/order": [
        "warn",
        {
          groups: [
            "external",
            "builtin",
            "internal",
            "sibling",
            "parent",
            "index",
          ],
          "newlines-between": "always",
        },
      ],

      // Sort imports
      "sort-imports": [
        "error",
        {
          allowSeparatedGroups: true,
          ignoreCase: true,
          ignoreDeclarationSort: true,
        },
      ],

      // Disable React-in-JSX-scope rule for new JSX transform
      "react/react-in-jsx-scope": "off",
    },
    languageOptions: {
      ...pluginReact.configs.flat.recommended.languageOptions,
    },
  },

  // Ignore certain files and directories
  {
    ignores: ["dist/**", "**.config.js", "manager.js", "preview.js"],
  },
];

export default config;
