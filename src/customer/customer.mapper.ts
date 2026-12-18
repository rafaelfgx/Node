import type Customer from "./customer.entity.js";
import type CustomerDocument from "./customer.document.js";
import type CustomerDto from "./dto/customer.dto.js";

export default class CustomerMapper {
    static toEntity(document: CustomerDocument): Customer {
        return { id: document._id, name: document.name };
    }

    static toDocument(entity: Customer): CustomerDocument {
        return { _id: entity.id, name: entity.name };
    }

    static toDto(entity: Customer): CustomerDto {
        return { id: entity.id, name: entity.name };
    }
}
