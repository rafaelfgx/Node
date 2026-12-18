import * as z from "zod";

export default class CustomerValidator {
    static readonly #name = z.string().trim().min(3).max(250);

    static readonly create = z.object({ name: this.#name });

    static readonly update = z.object({ name: this.#name });
}
