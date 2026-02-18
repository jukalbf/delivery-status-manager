import { randomUUID } from "node:crypto";

interface IProduct {
  product_id?: string;
  name: string;
  stock_quantity: number;
}

class ProductService {
  private static products: IProduct[] = [];

  getAllProducts(): IProduct[] {
    return ProductService.products;
  }

  registerProduct(newProductInfos: IProduct): IProduct {
    const { name, stock_quantity } = newProductInfos;

    const newProduct: IProduct = {
      name,
      stock_quantity,
      product_id: randomUUID(),
    };

    ProductService.products.push(newProduct);

    return newProduct;
  }

  deleteProduct(product_id: string): string {
    const productTarget = ProductService.products.find(
      (product) => product.product_id === product_id
    );

    if (!productTarget) throw new Error("Product not found.");

    ProductService.products.splice(
      1,
      ProductService.products.indexOf(productTarget)
    );

    return "Product successfully deleted.";
  }
}

export default ProductService;
