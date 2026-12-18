import { describe, it, expect } from "vitest";
import Data from "#test/data.js";
import CustomerMapper from "#src/customer/customer.mapper.js";

describe("CustomerMapper", () => {
    it("should map document to entity", () => {
        expect(CustomerMapper.toEntity(Data.customerDocument)).toEqual(Data.customer);
    });

    it("should map entity to document", () => {
        expect(CustomerMapper.toDocument(Data.customer)).toEqual(Data.customerDocument);
    });

    it("should map entity to dto", () => {
        expect(CustomerMapper.toDto(Data.customer)).toEqual(Data.customer);
    });
});
