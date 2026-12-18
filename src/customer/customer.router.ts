import { Router } from "express";
import validatorMiddleware from "#src/shared/validator.middleware.js";
import { customerController } from "./customer.container.js";
import CustomerValidator from "./customer.validator.js";

export default Router()
    .get("/", customerController.list)
    .get("/:id", customerController.get)
    .post("/", validatorMiddleware(CustomerValidator.create), customerController.create)
    .put("/:id", validatorMiddleware(CustomerValidator.update), customerController.update)
    .delete("/:id", customerController.delete);
