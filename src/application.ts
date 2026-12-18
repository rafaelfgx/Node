import express, { json, type ErrorRequestHandler } from "express";
import helmet from "helmet";
import cors from "cors";
import customerRouter from "./customer/customer.router.js";

const errorHandler: ErrorRequestHandler = (error, _request, response, _next) => {
    const status = error.status ?? 500;
    if (status >= 500) console.error(error);
    response.sendStatus(status);
};

export default express()
    .use(helmet(), cors(), json())
    .get("/", (_, response) => response.sendStatus(200))
    .get("/favicon.ico", (_, response) => response.sendStatus(204))
    .use("/customers", customerRouter)
    .use(errorHandler);
