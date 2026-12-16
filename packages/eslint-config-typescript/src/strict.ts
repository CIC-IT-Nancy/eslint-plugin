import {defineConfig} from "eslint/config";
import recommended from "./recommended";
import baseStrict from '@cic-it-nancy/eslint-config-base/strict';

const strict = defineConfig({
        extends: [
            baseStrict,
            recommended,
        ],
        rules: {
            '@typescript-eslint/member-ordering': 'error',

            '@typescript-eslint/consistent-type-definitions': [
                'error',
                'interface',
            ],

            '@typescript-eslint/array-type': [
                'error',
                {
                    default: 'array-simple',
                    readonly: 'array-simple',
                },
            ],

            '@typescript-eslint/sort-type-constituents': 'error',
            '@typescript-eslint/prefer-for-of': 'error',
            '@typescript-eslint/prefer-regexp-exec': 'error',
            '@typescript-eslint/prefer-string-starts-ends-with': 'error',
            '@typescript-eslint/switch-exhaustiveness-check': 'error',
        },
    },
);

export default strict;
