import { describe, it, expect } from "vitest";
import request from "supertest";
import application from "#src/application.js";
import Data from "#test/data.js";

describe("CustomerIntegration", () => {
    const create = async () => (await request(application).post("/customers").send(Data.customerWithoutId)).body as string;

    describe("List", () => {
        it("should return 404 when empty", async () => {
            expect((await request(application).get("/customers")).status).toBe(404);
        });

        it("should return 200", async () => {
            await create();
            const response = await request(application).get("/customers");
            expect(response.status).toBe(200);
            expect(response.body).toHaveLength(1);
        });
    });

    describe("Get", () => {
        it("should return 404 for unknown id", async () => {
            expect((await request(application).get(`/customers/${Data.id}`)).status).toBe(404);
        });

        it("should return 200", async () => {
            const id = await create();
            const response = await request(application).get(`/customers/${id}`);
            expect(response.status).toBe(200);
            expect(response.body).toEqual({ id, ...Data.customerWithoutId });
        });
    });

    describe("Create", () => {
        it("should return 400 for invalid body", async () => {
            expect((await request(application).post("/customers").send({ name: "N" })).status).toBe(400);
        });

        it("should return 400 for malformed json", async () => {
            expect((await request(application).post("/customers").set("Content-Type", "application/json").send("{")).status).toBe(400);
        });

        it("should return 201", async () => {
            const response = await request(application).post("/customers").send(Data.customerWithoutId);
            expect(response.status).toBe(201);
            expect(response.body).toEqual(expect.any(String));
        });
    });

    describe("Update", () => {
        it("should return 404 without id", async () => {
            expect((await request(application).put("/customers/")).status).toBe(404);
        });

        it("should return 400 for invalid body", async () => {
            expect((await request(application).put(`/customers/${Data.id}`)).status).toBe(400);
        });

        it("should return 204 and update", async () => {
            const id = await create();
            expect((await request(application).put(`/customers/${id}`).send({ name: "Updated" })).status).toBe(204);
            expect((await request(application).get(`/customers/${id}`)).body).toEqual({ id, name: "Updated" });
        });
    });

    describe("Delete", () => {
        it("should return 404 without id", async () => {
            expect((await request(application).delete("/customers/")).status).toBe(404);
        });

        it("should return 204 for unknown id", async () => {
            expect((await request(application).delete(`/customers/${Data.id}`)).status).toBe(204);
        });

        it("should return 204 and delete", async () => {
            const id = await create();
            expect((await request(application).delete(`/customers/${id}`)).status).toBe(204);
            expect((await request(application).get(`/customers/${id}`)).status).toBe(404);
        });
    });
});
