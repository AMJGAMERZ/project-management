const express = require("express");
const router = express.Router();

/* ===============================
   TEMP PRODUCT DATA (DEMO)
   Later you can connect MongoDB
================================ */
let products = [
  {
    id: 1,
    name: "Laptop",
    price: 50000,
    category: "Electronics"
  },
  {
    id: 2,
    name: "Headphones",
    price: 2000,
    category: "Electronics"
  },
  {
    id: 3,
    name: "Shoes",
    price: 3000,
    category: "Fashion"
  },
  {
    id: 4,
    name: "T-Shirt",
    price: 1200,
    category: "Fashion"
  }
];

/* ===============================
   GET ALL PRODUCTS
   GET /api/products
================================ */
router.get("/", (req, res) => {
  res.json(products);
});

/* ===============================
   GET SINGLE PRODUCT
   GET /api/products/:id
================================ */
router.get("/:id", (req, res) => {
  const product = products.find(
    p => p.id === parseInt(req.params.id)
  );

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
});

/* ===============================
   ADD PRODUCT (ADMIN)
   POST /api/products
================================ */
router.post("/", (req, res) => {
  const { name, price, category } = req.body;

  if (!name || !price || !category) {
    return res.status(400).json({ message: "All fields required" });
  }

  const newProduct = {
    id: products.length + 1,
    name,
    price,
    category
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

/* ===============================
   DELETE PRODUCT
   DELETE /api/products/:id
================================ */
router.delete("/:id", (req, res) => {
  products = products.filter(
    p => p.id !== parseInt(req.params.id)
  );

  res.json({ message: "Product deleted" });
});

module.exports = router;
