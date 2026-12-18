import { MongoClient, type Collection, type Db, type Document } from "mongodb";

export default class MongoService {
    static #client: MongoClient;
    static db: Db;

    static async connect() {
        const url = process.env.MONGODB_URL;
        if (!url) throw new Error("MONGODB_URL is not defined");
        this.#client = new MongoClient(url);
        await this.#client.connect();
        this.db = this.#client.db();
    }

    static async disconnect() {
        await this.#client.close();
    }

    static collection<T extends Document>(name: string): Collection<T> {
        return this.db.collection<T>(name);
    }
}
