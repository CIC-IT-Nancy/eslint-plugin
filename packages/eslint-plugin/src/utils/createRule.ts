import {ESLintUtils} from "@typescript-eslint/utils";

const createRule = ESLintUtils.RuleCreator(
    name => `https://github.com/CIC-IT-Nancy/eslint-plugin/docs/${name}.md`,
);

export default createRule;