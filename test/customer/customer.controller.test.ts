import { vi, describe, it, expect } from "vitest";
import type { Request, Response } from "express";
import Data from "#test/data.js";
import CustomerRepository from "#src/customer/customer.repository.js";
import CustomerService from "#src/customer/customer.service.js";
import CustomerController from "#src/customer/customer.controller.js";

describe("CustomerController", () => {
    const customerService = new CustomerService(new CustomerRepository());
    const customerController = new CustomerController(customerService);

    const createRequest = <T extends Request>(request: Partial<Request>) => request as T;

    const createResponse = () => {
        const response = {} as Response;
        response.status = vi.fn(() => response);
        response.json = vi.fn(() => response);
        response.sendStatus = vi.fn(() => response);
        return response;
    };

    describe("List", () => {
        it("should return 404", async () => {
            const response = createResponse();
            vi.spyOn(customerService, "list").mockResolvedValue([]);
            await customerController.list(createRequest({}), response);
            expect(response.status).toHaveBeenCalledWith(404);
            expect(response.json).toHaveBeenCalledWith([]);
        });

        it("should return 200", async () => {
            const response = createResponse();
            vi.spyOn(customerService, "list").mockResolvedValue([Data.customer]);
            await customerController.list(createRequest({}), response);
            expect(response.status).toHaveBeenCalledWith(200);
            expect(response.json).toHaveBeenCalledWith([Data.customer]);
        });
    });

    describe("Get", () => {
        it("should return 404", async () => {
            const response = createResponse();
            vi.spyOn(customerService, "get").mockResolvedValue(null);
            await customerController.get(createRequest({ params: { id: Data.id } }), response);
            expect(response.status).toHaveBeenCalledWith(404);
            expect(response.json).toHaveBeenCalledWith(null);
        });

        it("should return 200", async () => {
            const response = createResponse();
            vi.spyOn(customerService, "get").mockResolvedValue(Data.customer);
            await customerController.get(createRequest({ params: { id: Data.customer.id } }), response);
            expect(response.status).toHaveBeenCalledWith(200);
            expect(response.json).toHaveBeenCalledWith(Data.customer);
        });
    });

    describe("Create", () => {
        it("should return 201", async () => {
            const response = createResponse();
            vi.spyOn(customerService, "create").mockResolvedValue(Data.customer.id);
            await customerController.create(createRequest({ body: Data.customerWithoutId }), response);
            expect(customerService.create).toHaveBeenCalledWith(Data.customerWithoutId);
            expect(response.status).toHaveBeenCalledWith(201);
            expect(response.json).toHaveBeenCalledWith(Data.customer.id);
        });
    });

    describe("Update", () => {
        it("should return 204 using route id", async () => {
            const response = createResponse();
            vi.spyOn(customerService, "update").mockResolvedValue();
            await customerController.update(createRequest({ params: { id: Data.customer.id }, body: { id: Data.id, name: "Name" } }), response);
            expect(customerService.update).toHaveBeenCalledWith(Data.customer);
            expect(response.sendStatus).toHaveBeenCalledWith(204);
        });
    });

    describe("Delete", () => {
        it("should return 204", async () => {
            const response = createResponse();
            vi.spyOn(customerService, "delete").mockResolvedValue();
            await customerController.delete(createRequest({ params: { id: Data.customer.id } }), response);
            expect(customerService.delete).toHaveBeenCalledWith(Data.customer.id);
            expect(response.sendStatus).toHaveBeenCalledWith(204);
        });
    });
});
