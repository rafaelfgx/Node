import { randomUUID } from "node:crypto";
import CustomerMapper from "./customer.mapper.js";
import type CustomerRepository from "./customer.repository.js";
import type CustomerDto from "./dto/customer.dto.js";
import type CreateCustomerDto from "./dto/create.customer.dto.js";
import type UpdateCustomerDto from "./dto/update.customer.dto.js";

export default class CustomerService {
    constructor(private readonly customerRepository: CustomerRepository) {}

    async list(): Promise<CustomerDto[]> {
        const customers = await this.customerRepository.list();
        return customers.map(CustomerMapper.toDto);
    }

    async get(id: string): Promise<CustomerDto | null> {
        const customer = await this.customerRepository.get(id);
        return customer && CustomerMapper.toDto(customer);
    }

    async create({ name }: CreateCustomerDto): Promise<string> {
        return this.customerRepository.create({ id: randomUUID(), name });
    }

    async update({ id, name }: UpdateCustomerDto): Promise<void> {
        await this.customerRepository.update({ id, name });
    }

    async delete(id: string): Promise<void> {
        await this.customerRepository.delete(id);
    }
}
