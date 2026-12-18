import { describe, it, expect } from "vitest";
import Data from "#test/data.js";
import CustomerRepository from "#src/customer/customer.repository.js";

describe("CustomerRepository", () => {
    const customerRepository = new CustomerRepository();

    describe("List", () => {
        it("should return empty list", async () => {
            expect(await customerRepository.list()).toEqual([]);
        });

        it("should return list", async () => {
            await customerRepository.create(Data.customer);
            expect(await customerRepository.list()).toEqual([Data.customer]);
        });
    });

    describe("Get", () => {
        it("should return null for unknown id", async () => {
            expect(await customerRepository.get(Data.id)).toBeNull();
        });

        it("should return object", async () => {
            const id = await customerRepository.create(Data.customer);
            expect(await customerRepository.get(id)).toEqual(Data.customer);
        });
    });

    describe("Create", () => {
        it("should create object", async () => {
            expect(await customerRepository.create(Data.customer)).toBe(Data.customer.id);
        });
    });

    describe("Update", () => {
        it("should ignore unknown id", async () => {
            await customerRepository.update(Data.customer);
            expect(await customerRepository.list()).toEqual([]);
        });

        it("should update object", async () => {
            const id = await customerRepository.create(Data.customer);
            await customerRepository.update({ id, name: "Updated" });
            expect(await customerRepository.get(id)).toEqual({ id, name: "Updated" });
        });
    });

    describe("Delete", () => {
        it("should ignore unknown id", async () => {
            await expect(customerRepository.delete(Data.id)).resolves.toBeUndefined();
        });

        it("should delete object", async () => {
            const id = await customerRepository.create(Data.customer);
            await customerRepository.delete(id);
            expect(await customerRepository.get(id)).toBeNull();
        });
    });
});
