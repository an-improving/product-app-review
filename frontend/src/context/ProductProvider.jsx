import { useState, useEffect } from "react";
import { ProductContext } from "./ProductContext";

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/products")
      .then((res) => res.json())
      .then(setProducts);
  }, []);

  async function addReview(productId, review) {
    const res = await fetch(
      `http://localhost:3001/products/${productId}/reviews`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(review),
      }
    );

    const updated = await res.json();

    setProducts((prev) => prev.map((p) => (p.id === productId ? updated : p)));
  }

  return (
    <ProductContext.Provider value={{ products, addReview }}>
      {children}
    </ProductContext.Provider>
  );
}
