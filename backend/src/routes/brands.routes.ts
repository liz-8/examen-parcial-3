import { Router } from "express";
import { BrandController } from "../controllers/brands.controller.ts";
import { paginationValidator } from "../validators/pagination.ts";
import { validate } from "../middlewares/validateDate.ts";

export class BrandRoutes {
    static get router(): Router {
        const router = Router();
        const brandController = new BrandController();

        router.get('/', paginationValidator, validate, brandController.getBrands);
        router.post('/', brandController.createBrand);

        return router;
    }
}
