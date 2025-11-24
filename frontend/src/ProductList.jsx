import { useContext, useState } from "react";
import { ProductContext } from "./context/ProductContext";

export default function ProductList() {
  const { products, addReview } = useContext(ProductContext);

  const [form, setForm] = useState({ reviewer: "", rating: 1, comment: "" });
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState("");

  function handleSelect(id) {
    setSelected(id);
    setError("");
    setForm({ reviewer: "", rating: 1, comment: "" });
  }

  async function handleSubmit(e, productId) {
    e.preventDefault();

    if (!form.reviewer.trim() || !form.comment.trim()) {
      setError("Nombre y comentario obligatorio.");
      return;
    }

    if (form.rating < 1 || form.rating > 5) {
      setError("Puntaje debe ser de 1 a 5.");
      return;
    }

    const res = await addReview(productId, form);

    if (res?.error) {
      setError(res.error);
      return;
    }

    setForm({ reviewer: "", rating: 1, comment: "" });
    setSelected(null);
    setError("");
  }

  return (
    <div>
      <h1>Products</h1>

      {products.map((p) => (
        <div key={p.id} style={{ marginBottom: "2rem" }}>
          <h2 onClick={() => handleSelect(p.id)} style={{ cursor: "pointer" }}>
            {p.name}
          </h2>

          {p.reviews.map((r, i) => (
            <p key={i}>
              <strong>{r.reviewer}</strong>: {r.comment} ({r.rating})
            </p>
          ))}

          {selected === p.id && (
            <form
              onSubmit={(e) => handleSubmit(e, p.id)}
              style={{ marginTop: "1rem", paddingLeft: "1rem" }}
            >
              <input
                placeholder="Nombre"
                value={form.reviewer}
                onChange={(e) => {
                  setForm({ ...form, reviewer: e.target.value });
                  setError("");
                }}
              />

              <input
                type="number"
                min="1"
                max="5"
                value={form.rating}
                onChange={(e) => {
                  setForm({ ...form, rating: Number(e.target.value) });
                  setError("");
                }}
              />

              <input
                placeholder="Comentarios"
                value={form.comment}
                onChange={(e) => {
                  setForm({ ...form, comment: e.target.value });
                  setError("");
                }}
              />

              <button type="submit">Enviar Review</button>

              {error && (
                <p style={{ color: "red", marginTop: "0.5rem" }}>{error}</p>
              )}
            </form>
          )}
        </div>
      ))}
    </div>
  );
}
