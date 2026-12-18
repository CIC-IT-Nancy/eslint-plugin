import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import importPlugin from "eslint-plugin-import";
import prettierRecommended from "eslint-plugin-prettier/recommended";
import cicItPlugin from "@cic-it-nancy/eslint-plugin";

const recommended = defineConfig({
    extends: [js.configs.recommended, importPlugin.flatConfigs.recommended, prettierRecommended],
    plugins: {
        "@cic-it-nancy/eslint-plugin": cicItPlugin,
    },
    rules: {
        // === JavaScript Best Practices ===
        // Enforce curly braces for all control flow statements
        curly: "error",
        // Require the use of === and !== for comparisons
        eqeqeq: "error",
        // Disallow variable shadowing
        "no-shadow": "error",
        // Require let or const instead of var
        "no-var": "error",
        // Require radix parameter when using parseInt()
        radix: "error",
        // Require semicolons at the end of statements
        semi: "error",

        // === Console and Debugging ===
        // Warn about console usage, but allow warn and error methods
        "no-console": [
            "warn",
            {
                allow: ["warn", "error"],
            },
        ],

        // === Error Prevention ===
        // Disallow assignment to import declarations
        "no-import-assign": "error",
        // Disallow unexpected multiline expressions
        "no-unexpected-multiline": "error",
        // Disallow self-assignment
        "no-self-assign": "error",
        // Disallow unreachable code
        "no-unreachable": "error",
        // Disallow unreachable loop code
        "no-unreachable-loop": "error",
        // Disallow unsafe optional chaining
        "no-unsafe-optional-chaining": "error",

        // === Import/Export Rules ===
        // Ensure imports are listed before other statements
        "import/first": "error",
        // Require a newline after each import statement
        "import/newline-after-import": "error",
        // Disallow empty named blocks in import declarations
        "import/no-empty-named-blocks": "error",
        // Disallow unnecessary path segments in import declarations
        "import/no-useless-path-segments": "error",

        // === Prettier Integration ===
        // Enforce prettier formatting rules
        "prettier/prettier": [
            "error",
            {
                singleQuote: true,
                trailingComma: "all",
                tabWidth: 4,
                bracketSpacing: true,
                arrowParens: "always",
                endOfLine: "lf",
                semi: true,
                printWidth: 120,
            },
        ],

        // === Custom Rules ===
        // Require a cause property when throwing Error instances
        "@cic-it-nancy/eslint-plugin/require-error-cause": "warn",
    },
});

export default recommended;
