const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let products = [
  { id: 1, name: "Zanahoria", reviews: [] },
  { id: 2, name: "Papa", reviews: [] },
];

app.get("/products", (req, res) => {
  res.json(products);
});

app.post("/products/:id/reviews", (req, res) => {
  const { reviewer, rating, comment } = req.body;

  if (!reviewer || !comment || rating < 1 || rating > 5) {
    return res.status(400).json({ message: "Review Invalida" });
  }

  const product = products.find((p) => p.id == req.params.id);
  if (!product) {
    return res.status(404).json({ message: "No encontrado" });
  }

  product.reviews.push({ reviewer, rating, comment });
  res.status(201).json(product);
});

app.listen(3001, () => console.log("TallerUS API running on 3001"));

module.exports = app;
