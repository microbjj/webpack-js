import { defineConfig } from "eslint/config";

export default defineConfig([
    {
        files: ["**/*.js"],
        rules: {
            semi: "warn",
            "prefer-const": "error",
        },
    },
]);
