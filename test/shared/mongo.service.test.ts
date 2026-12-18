import { vi, beforeEach, describe, it, expect } from "vitest";

describe("MongoService", () => {
    const clientMock = { db: vi.fn(), connect: vi.fn(), close: vi.fn() };

    vi.doMock("mongodb", () => ({
        MongoClient: class {
            constructor() {
                return clientMock;
            }
        }
    }));

    beforeEach(() => {
        vi.resetModules();
        vi.stubEnv("MONGODB_URL", "mongodb://localhost");
    });

    const getMongoService = async () => (await import("#src/shared/mongo.service.js")).default;

    it("should throw when url is not defined", async () => {
        vi.stubEnv("MONGODB_URL", "");
        await expect((await getMongoService()).connect()).rejects.toThrow("MONGODB_URL is not defined");
        expect(clientMock.connect).not.toHaveBeenCalled();
    });

    it("should open connection", async () => {
        await (await getMongoService()).connect();
        expect(clientMock.connect).toHaveBeenCalledTimes(1);
        expect(clientMock.db).toHaveBeenCalledTimes(1);
    });

    it("should close connection", async () => {
        const mongoService = await getMongoService();
        await mongoService.connect();
        await mongoService.disconnect();
        expect(clientMock.close).toHaveBeenCalledTimes(1);
    });
});
