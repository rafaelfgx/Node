import type { Request, Response } from "express";
import type CustomerService from "./customer.service.js";

type IdRequest = Request<{ id: string }>;

export default class CustomerController {
    constructor(private readonly customerService: CustomerService) {}

    list = async (_request: Request, response: Response) => {
        const result = await this.customerService.list();
        response.status(result.length ? 200 : 404).json(result);
    };

    get = async (request: IdRequest, response: Response) => {
        const result = await this.customerService.get(request.params.id);
        response.status(result ? 200 : 404).json(result);
    };

    create = async (request: Request, response: Response) => {
        const result = await this.customerService.create(request.body);
        response.status(201).json(result);
    };

    update = async (request: IdRequest, response: Response) => {
        await this.customerService.update({ ...request.body, id: request.params.id });
        response.sendStatus(204);
    };

    delete = async (request: IdRequest, response: Response) => {
        await this.customerService.delete(request.params.id);
        response.sendStatus(204);
    };
}
