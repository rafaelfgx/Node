import { defineConfig } from "vitest/config";
import { resolve } from "node:path";

export default defineConfig({
    resolve: {
        alias: {
            "#src": resolve(import.meta.dirname, "src"),
            "#test": resolve(import.meta.dirname, "test")
        }
    },
    test: {
        mockReset: true,
        restoreMocks: true,
        unstubEnvs: true,
        setupFiles: ["./test/setup.ts"],
        coverage: {
            provider: "v8",
            include: ["src/**"],
            exclude: ["src/main.ts", "src/application.ts"],
            reporter: ["text", "json", "html"],
            thresholds: { 100: true }
        }
    }
});
