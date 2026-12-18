import type { RequestHandler } from "express";
import type { ZodType } from "zod";

export default function validatorMiddleware(schema: ZodType): RequestHandler {
    return (request, response, next) => {
        const result = schema.safeParse(request.body);

        if (!result.success) {
            const errors = result.error.issues.map(({ path, message }) => ({ path: path.join("."), message }));
            response.status(400).json({ errors });
            return;
        }

        request.body = result.data;
        next();
    };
}
