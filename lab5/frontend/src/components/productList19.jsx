import { Component, Suspense, use } from "react";
import Product from "./Product";

const fetchProducts = async () => {
  const resp = await fetch("https://dummyjson.com/products");
  if (!resp.ok) {
    throw new Error("Products could not be fetched.");
  }
  const data = await resp.json();
  return data.products;
};

const productsPromise = fetchProducts();

const ProductList19 = () => {
  const products = use(productsPromise);

  return (
    <main className="product-list">
      <h1>
        Total {products.length} {products.length === 1 ? "product" : "products"}{" "}
        found from React 19
      </h1>
      <div className="product-grid">
        {products.map((item) => (
          <Product key={item.id} {...item} />
        ))}
      </div>
    </main>
  );
};

class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <p role="alert">Products could not be loaded. Please try again later.</p>;
    }

    return this.props.children;
  }
}

const LoadProductList = () => (
  <ErrorBoundary>
    <Suspense fallback={<p role="status">Loading products...</p>}>
      <ProductList19 />
    </Suspense>
  </ErrorBoundary>
);

export default LoadProductList;
