const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const productsRoutes = require("./routes/products");
const tasksRoutes = require("./routes/tasks");

const app = express();

/* ====== MIDDLEWARE (ALWAYS FIRST) ====== */
app.use(cors());
app.use(express.json());

/* ====== ROUTES ====== */
app.use("/api/auth", authRoutes);
app.use("/api/products", productsRoutes);
app.use("/api/tasks", tasksRoutes);

/* ====== DATABASE ====== */
mongoose
  .connect(
    "mongodb+srv://anmoljanghid07_db_user:Amjgamerz007@cluster0.ghw64qn.mongodb.net/project_management"
  )
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error("Mongo Error:", err));

/* ====== SERVER ====== */
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
