import createRule from "../utils/createRule";

import { TSESTree } from "@typescript-eslint/utils";
import { Rule } from "eslint";

type Options = [{ errorClasses?: string[] }];
type MessageIds = "missingCause";

export default createRule<Options, MessageIds>({
    name: "require-error-cause",
    meta: {
        type: "problem",
        docs: {
            description: "Require a cause property when throwing Error instances",
        },
        schema: [
            {
                type: "object",
                additionalProperties: false,
                properties: {
                    errorClasses: {
                        type: "array",
                        items: { type: "string" },
                    },
                },
            },
        ],
        messages: {
            missingCause: "Thrown '{{name}}' must define a 'cause' property.",
        },
        defaultOptions: [
            {
                errorClasses: [
                    "Error",
                    "TypeError",
                    "RangeError",
                    "ReferenceError",
                    "SyntaxError",
                    "URIError",
                    "EvalError",
                ],
            },
        ],
    },
    create(context, [options]) {
        const classes = new Set(options.errorClasses ?? []);

        function hasCause(node: TSESTree.ObjectExpression): boolean {
            return node.properties.some((property) => {
                if (property.type !== "Property") {
                    return false;
                }

                if (property.key.type === "Identifier") {
                    return property.key.name === "cause";
                }

                if (property.key.type === "Literal") {
                    return property.key.value === "cause";
                }

                return false;
            });
        }

        return {
            ThrowStatement(node) {
                const argument = node.argument;

                if (!argument || argument.type !== "NewExpression") {
                    return;
                }
                if (argument.callee.type !== "Identifier") {
                    return;
                }

                const errorName = argument.callee.name;

                if (!classes.has(errorName)) {
                    return;
                }

                const args = argument.arguments;

                if (args.length < 2 || args[1]?.type !== "ObjectExpression" || !hasCause(args[1])) {
                    context.report({
                        node: argument,
                        messageId: "missingCause",
                        data: { name: errorName },
                    });
                }
            },
        };
    },
}) as unknown as Rule.RuleModule;
