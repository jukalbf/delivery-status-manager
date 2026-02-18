import express, { type Router, type Request, type Response } from "express";
import ProductController from "../controllers/product.controller.ts";
import ProductService from "../services/product.service.ts";

const router: Router = express.Router();
const productService = new ProductService();
const productController = new ProductController(productService);

router.get("/", (req: Request, res: Response) =>
  productController.getAllProducts(req, res)
);
router.post("/", (req: Request, res: Response) =>
  productController.registerProduct(req, res)
);
router.delete("/:product_id", (req: Request, res: Response) =>
  productController.deleteProduct(req, res)
);

export default router;
