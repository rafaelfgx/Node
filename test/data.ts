export default class Data {
    static readonly id = "00000000-0000-0000-0000-000000000000";
    static readonly customerWithoutId = { name: "Name" };
    static readonly customer = { id: "11111111-1111-1111-1111-111111111111", ...Data.customerWithoutId };
    static readonly customerDocument = { _id: Data.customer.id, ...Data.customerWithoutId };
}
