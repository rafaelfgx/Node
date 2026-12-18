import application from "./application.js";
import MongoService from "./shared/mongo.service.js";

const port = Number(process.env.PORT ?? 3000);

await MongoService.connect();

const server = application.listen(port, () => console.log(`http://localhost:${port}`));

const shutdown = () => server.close(() => void MongoService.disconnect());

process.once("SIGINT", shutdown).once("SIGTERM", shutdown);
