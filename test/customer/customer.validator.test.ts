import { describe, expect, it } from "vitest";
import CustomerValidator from "#src/customer/customer.validator.js";

describe("CustomerValidator", () => {
    describe.each([
        { name: "create", schema: CustomerValidator.create },
        { name: "update", schema: CustomerValidator.update }
    ])("$name", ({ schema }) => {
        it("should fail when payload is empty", () => {
            expect(schema.safeParse({}).success).toBe(false);
        });

        it("should fail when name is too short", () => {
            expect(schema.safeParse({ name: "N" }).success).toBe(false);
        });

        it("should fail when name is too long", () => {
            expect(schema.safeParse({ name: "N".repeat(251) }).success).toBe(false);
        });

        it("should trim name and strip unknown keys", () => {
            expect(schema.parse({ id: "id", name: "  Name  " })).toEqual({ name: "Name" });
        });
    });
});
