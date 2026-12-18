import { vi, describe, it, expect } from "vitest";
import Data from "#test/data.js";
import CustomerRepository from "#src/customer/customer.repository.js";
import CustomerService from "#src/customer/customer.service.js";

describe("CustomerService", () => {
    const customerRepository = new CustomerRepository();
    const customerService = new CustomerService(customerRepository);

    describe("List", () => {
        it.each([
            { name: "should return empty list", customers: [] },
            { name: "should return list", customers: [Data.customer] }
        ])("$name", async ({ customers }) => {
            vi.spyOn(customerRepository, "list").mockResolvedValue(customers);
            expect(await customerService.list()).toEqual(customers);
            expect(customerRepository.list).toHaveBeenCalledTimes(1);
        });
    });

    describe("Get", () => {
        it("should return null", async () => {
            vi.spyOn(customerRepository, "get").mockResolvedValue(null);
            expect(await customerService.get(Data.customer.id)).toBeNull();
            expect(customerRepository.get).toHaveBeenCalledWith(Data.customer.id);
        });

        it("should return object", async () => {
            vi.spyOn(customerRepository, "get").mockResolvedValue(Data.customer);
            expect(await customerService.get(Data.customer.id)).toEqual(Data.customer);
            expect(customerRepository.get).toHaveBeenCalledWith(Data.customer.id);
        });
    });

    describe("Create", () => {
        it("should create object with generated id", async () => {
            vi.spyOn(customerRepository, "create").mockImplementation(async ({ id }) => id);
            const id = await customerService.create(Data.customerWithoutId);
            expect(id).toEqual(expect.any(String));
            expect(customerRepository.create).toHaveBeenCalledWith({ id, ...Data.customerWithoutId });
        });
    });

    describe("Update", () => {
        it("should update object", async () => {
            vi.spyOn(customerRepository, "update").mockResolvedValue();
            await customerService.update(Data.customer);
            expect(customerRepository.update).toHaveBeenCalledWith(Data.customer);
        });
    });

    describe("Delete", () => {
        it("should delete object", async () => {
            vi.spyOn(customerRepository, "delete").mockResolvedValue();
            await customerService.delete(Data.customer.id);
            expect(customerRepository.delete).toHaveBeenCalledWith(Data.customer.id);
        });
    });
});
