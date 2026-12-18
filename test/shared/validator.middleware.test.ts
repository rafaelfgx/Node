import { vi, describe, it, expect } from "vitest";
import type { Request, Response } from "express";
import * as z from "zod";
import validatorMiddleware from "#src/shared/validator.middleware.js";

describe("ValidatorMiddleware", () => {
    const middleware = validatorMiddleware(z.object({ name: z.string().trim() }));
    const next = vi.fn();

    const createResponse = () => {
        const response = {} as Response;
        response.status = vi.fn(() => response);
        response.json = vi.fn(() => response);
        return response;
    };

    it.each([
        { name: "invalid type", body: { name: 123 }, message: "Invalid input: expected string, received number" },
        { name: "required", body: {}, message: "Invalid input: expected string, received undefined" }
    ])("should return 400 when $name", ({ body, message }) => {
        const response = createResponse();
        middleware({ body } as Request, response, next);
        expect(response.status).toHaveBeenCalledWith(400);
        expect(response.json).toHaveBeenCalledWith({ errors: [{ path: "name", message }] });
        expect(next).not.toHaveBeenCalled();
    });

    it("should replace body with parsed data and call next", () => {
        const request = { body: { name: " Name ", extra: true } } as Request;
        const response = createResponse();
        middleware(request, response, next);
        expect(response.status).not.toHaveBeenCalled();
        expect(next).toHaveBeenCalledTimes(1);
        expect(request.body).toEqual({ name: "Name" });
    });
});
