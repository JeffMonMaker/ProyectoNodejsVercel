import { Router } from "express";

import * as controller from "../controllers/products.controller.js";

import verifyToken from "../middlewares/auth.middleware.js";

const router=Router();

router.get("/",verifyToken,controller.getProducts);

router.get("/:id",verifyToken,controller.getProduct);

router.post("/create",verifyToken,controller.createProduct);

router.delete("/:id",verifyToken,controller.deleteProduct);

router.put("/:id", verifyToken, controller.updateProduct);

export default router;