import MongoService from "#src/shared/mongo.service.js";
import type Customer from "./customer.entity.js";
import type CustomerDocument from "./customer.document.js";
import CustomerMapper from "./customer.mapper.js";

export default class CustomerRepository {
    private get customers() {
        return MongoService.collection<CustomerDocument>("customers");
    }

    async list(): Promise<Customer[]> {
        const documents = await this.customers.find().toArray();
        return documents.map(CustomerMapper.toEntity);
    }

    async get(id: string): Promise<Customer | null> {
        const document = await this.customers.findOne({ _id: id });
        return document && CustomerMapper.toEntity(document);
    }

    async create(customer: Customer): Promise<string> {
        await this.customers.insertOne(CustomerMapper.toDocument(customer));
        return customer.id;
    }

    async update({ id, name }: Customer): Promise<void> {
        await this.customers.updateOne({ _id: id }, { $set: { name } });
    }

    async delete(id: string): Promise<void> {
        await this.customers.deleteOne({ _id: id });
    }
}
