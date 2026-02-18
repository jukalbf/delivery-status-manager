import type { Request, Response } from "express";
import ProductService from "../services/product.service.ts";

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
      const { product_name, stock_quantity, product_image } = req.body;

      if (!product_image || !product_name || !stock_quantity)
        return res.status(400).json({ message: "Fields missing." });

      const newProduct = this.productService.registerProduct({
        stock_quantity,
        product_image,
        product_name,
      });

      return res
        .status(201)
        .json({ message: "Product successfully registered", newProduct });
    } catch (err) {
      return res
        .status(500)
        .json({ message: "server error.", error: (err as Error).message });
    }
  }

  deleteProduct(req: Request, res: Response): Response {
    try {
      const { product_id } = req.params;

      if (!product_id)
        return res.status(400).json({ message: "Fields missing." });

      const deleteResponse = this.productService.deleteProduct(
        product_id as string
      );

      return res.status(200).json({ message: deleteResponse });
    } catch (err) {
      return res
        .status(500)
        .json({ message: "server error.", error: (err as Error).message });
    }
  }
}

export default ProductController;
