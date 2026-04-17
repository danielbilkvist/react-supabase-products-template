import ProductCard from "../components/ProductCard";
import { useEffect, useState } from "react";

const URL = import.meta.env.VITE_SUPABASE_URL;
const APIKEY = import.meta.env.VITE_SUPABASE_APIKEY;

export default function HomePage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function loadProducts() {
      const response = await fetch(URL, {
        headers: {
          apikey: APIKEY,
        },
      });
      const data = await response.json();
      setProducts(data);
    }
    loadProducts();
  }, []);

  return (
    <main className="app">
      <h1 className="page-title">All Products</h1>
      <p className="status-msg">
        TODO: Implement GET products with fetch and replace starter data.
      </p>
      <section className="product-list">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </main>
  );
}
