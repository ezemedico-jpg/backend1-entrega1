const express = require("express");
const router = express.Router();
const ProductManager = require("../managers/ProductManager");

const manager = new ProductManager("./data/products.json");

router.get("/", async (req, res) => {
  res.json(await manager.getProducts());
});

router.get("/:pid", async (req, res) => {
  const prod = await manager.getProductById(req.params.pid);
  prod ? res.json(prod) : res.status(404).json({ error: "No encontrado" });
});

router.post("/", async (req, res) => {
  const nuevo = await manager.addProduct(req.body);
  res.status(201).json(nuevo);
});

router.put("/:pid", async (req, res) => {
  const updated = await manager.updateProduct(req.params.pid, req.body);
  updated ? res.json(updated) : res.status(404).json({ error: "No encontrado" });
});

router.delete("/:pid", async (req, res) => {
  await manager.deleteProduct(req.params.pid);
  res.json({ status: "Producto eliminado" });
});

module.exports = router;
