import { Router } from "express";
import {ProductRoutes} from "./products.routes.ts";
import {UserRoutes} from "./user.routes.ts";
import { AuthRoutes } from "./auth.router.ts";
import { BrandRoutes } from "./brands.routes.ts";

export class AppRoutes {
    static get router(): Router {
        const router = Router();
        router.use("/products", ProductRoutes.router);
        router.use("/users", UserRoutes.router);
        router.use("/auth", AuthRoutes.router);
        router.use("/brands", BrandRoutes.router);
        return router;
    }
}
