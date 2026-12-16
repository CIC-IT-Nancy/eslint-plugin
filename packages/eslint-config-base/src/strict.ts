import {defineConfig} from "eslint/config";
import recommended from "./recommended";
import cicItPlugin from '@cic-it-nancy/eslint-plugin';

const strict = defineConfig({
        extends: [
            recommended,
        ],
        plugins: {
            'cic-it-nancy-eslint-plugin': cicItPlugin
        },
        rules: {
            // === Type Checking ===
            // Enforce valid typeof comparisons (with string literals disabled)
            'valid-typeof': [
                'error',
                {
                    requireStringLiterals: false,
                },
            ],

            // === Undefined Variable Handling ===
            // Enforce no use of undefined variables, but allow typeof checks
            'no-undef': [
                'error',
                {
                    typeof: true,
                },
            ],

            // === Variable Usage ===
            // Disallow use of variables before they are defined
            'no-use-before-define': 'error',
            // Disallow useless backreferences in regular expressions
            'no-useless-backreference': 'error',

            // === Import/Export Rules ===
            // Disallow namespace imports
            'import/no-namespace': 'error',
            // Enforce consistent type specifier style for imports
            'import/consistent-type-specifier-style': 'error',

            // === Import Ordering ===
            // Enforce consistent ordering of import statements
            'import/order': [
                'error',
                {
                    groups: [
                        'index',    // Index files
                        'sibling',  // Sibling files
                        'parent',   // Parent directory files
                        'internal', // Internal modules
                        'external', // External modules (node_modules)
                        'builtin',  // Built-in Node.js modules
                        'object',   // Object imports
                        'type',     // Type-only imports
                    ],

                    alphabetize: {
                        order: 'asc',           // Alphabetical order
                        caseInsensitive: true,  // Case-insensitive sorting
                    },

                    'newlines-between': 'always', // Require newlines between groups
                },
            ],

            // === Custom Rules ===
            // Require a cause property when throwing Error instances
            'cic-it-nancy-eslint-plugin/require-error-cause': 'error',
        },
    },
);

export default strict;