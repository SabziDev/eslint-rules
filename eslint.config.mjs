import { defineConfig } from "@fullstacksjs/eslint-config";
import security from "eslint-plugin-security";
import sonarjs from "eslint-plugin-sonarjs";
import unicorn from "eslint-plugin-unicorn";

const baseRules = {
  "func-style": ["warn", "expression"],
  quotes: [
    "error",
    "double",
    { avoidEscape: true, allowTemplateLiterals: false },
  ],
  eqeqeq: ["error", "always"],
  "no-console": "warn",
};
const plugins = [
  security.configs.recommended,
  sonarjs.configs.recommended,
  unicorn.configs.recommended,
];
const pluginsRules = {
  "unicorn/filename-case": "off",
  "unicorn/name-replacements": [
    "error",
    {
      replacements: {
        prop: false,
        props: false,
        param: false,
        params: false,
        ref: false,
        refs: false,
        prev: false,
        e: false,
        req: false,
        res: false,
        err: false,
        opt: false,
        opts: false,
        env: false,
        btn: false,
        db: false,
      },
    },
  ],
  "unicorn/catch-error-name": ["error", { ignore: ["^err$"] }],
  "unicorn/no-null": "off",
  "unicorn/prefer-global-this": "off",
  "unicorn/default-export-style": "off",
};

const config = defineConfig(
  { rules: baseRules },

  plugins,
  { rules: pluginsRules },
);

export default config;
