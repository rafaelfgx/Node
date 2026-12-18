import { beforeAll, afterAll, afterEach, expect } from "vitest";
import { GenericContainer, type StartedTestContainer } from "testcontainers";
import MongoService from "#src/shared/mongo.service.js";

const suffixes = ["repository.test.ts", "integration.test.ts"];

let mongoContainer: StartedTestContainer | undefined;

beforeAll(async () => {
    const testPath = expect.getState().testPath;
    if (!testPath || !suffixes.some((suffix) => testPath.endsWith(suffix))) return;
    mongoContainer = await new GenericContainer("mongo").withExposedPorts(27017).start();
    process.env.MONGODB_URL = `mongodb://${mongoContainer.getHost()}:${mongoContainer.getMappedPort(27017)}/test`;
    await MongoService.connect();
}, 60_000);

afterEach(async () => {
    if (mongoContainer) await MongoService.db.dropDatabase();
});

afterAll(async () => {
    if (!mongoContainer) return;
    await MongoService.disconnect();
    await mongoContainer.stop();
}, 10_000);
