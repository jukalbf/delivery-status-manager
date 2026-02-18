import type { Request, Response } from "express";
import type ProductService from "../services/product.service.ts";

class ProductController {
  private productService: ProductService;

  constructor(productService: ProductService) {
    this.productService = productService;
  }

  getAllProducts(req: Request, res: Response): Response {
    try {
      const allProducts = this.productService.getAllProducts();

      return res.status(200).json(allProducts);
    } catch (err) {
      return res
        .status(500)
        .json({ message: "server error.", error: (err as Error).message });
    }
  }

  registerProduct(req: Request, res: Response): Response {
    try {
      const { name, stock_quantity } = req.body;

      if (!name || !stock_quantity)
        throw new Error("Name or stock_quantity not provided.");

      const newProduct = this.productService.registerProduct({
        name,
        stock_quantity,
      });

      return res
        .status(201)
        .json({ message: "Product successfully created.", newProduct });
    } catch (err) {
      return res
        .status(500)
        .json({ message: "server error", error: (err as Error).message });
    }
  }

  deleteProduct(req: Request, res: Response): Response {
    try {
      const { product_id } = req.params;

      if (!product_id) throw new Error("product_id not provided.");

      const deleteResponse = this.productService.deleteProduct(
        product_id as string
      );

      return res.status(200).json({ message: deleteResponse });
    } catch (err) {
      return res
        .status(500)
        .json({ message: "server error", error: (err as Error).message });
    }
  }
}

export default ProductController;
