import { useState, useEffect } from "react";
import Product from "./Product";

const ProductList19 = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const resp = await fetch("https://dummyjson.com/products");
      if (!resp.ok) {
        throw new Error("products not able to fetch");
      }
      const data = await resp.json();
      console.log(data.products);
      setProducts(data.products);
    };
    fetchProducts();
  }, []);

  return (
    <main className="product-list">
      <h1>
        Total {products.length} {products.length === 1 ? "product" : "products"}{" "}
        found
      </h1>

      <div className="product-grid">
        {products.map((item) => (
          <Product key={item.id} {...item} />
        ))}
      </div>
    </main>
  );
};
export default ProductList19;