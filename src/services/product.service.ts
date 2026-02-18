import { randomUUID } from "node:crypto";

interface IProduct {
  product_id?: string;
  product_name: string;
  stock_quantity: number;
  product_image: string;
}

class ProductService {
  private static products: IProduct[] = [];

  getAllProducts(): IProduct[] {
    return ProductService.products;
  }

  registerProduct(newProductInfos: IProduct): IProduct {
    const { product_name, stock_quantity, product_image } = newProductInfos;

    const newProduct: IProduct = {
      product_id: randomUUID(),
      product_name,
      stock_quantity,
      product_image,
    };

    ProductService.products.push(newProductInfos);

    return newProduct;
  }

  deleteProduct(product_id: string): string {
    const productTarget: IProduct | undefined = ProductService.products.find(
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
