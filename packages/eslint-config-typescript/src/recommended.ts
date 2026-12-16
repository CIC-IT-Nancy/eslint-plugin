import { defineConfig } from "eslint/config";

import baseRecommended from '@cic-it-nancy/eslint-config-base/recommended';
import tsEslint from 'typescript-eslint';

const recommended = defineConfig(
    {
        extends: [
            baseRecommended,
            ...tsEslint.configs.recommended,
        ],
        rules: {
            '@typescript-eslint/await-thenable': 'error',
            '@typescript-eslint/no-floating-promises': 'error',
            '@typescript-eslint/no-misused-promises': 'error',
            '@typescript-eslint/no-unnecessary-type-assertion': 'error',
            '@typescript-eslint/no-unnecessary-type-constraint': 'error',
            '@typescript-eslint/no-unsafe-return': 'error',
            '@typescript-eslint/no-unnecessary-boolean-literal-compare': 'error',
            '@typescript-eslint/use-unknown-in-catch-callback-variable': 'error',
        },
    },
);

export default recommended;
