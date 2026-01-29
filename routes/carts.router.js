const express = require("express");
const router = express.Router();
const CartManager = require("../managers/CartManager");

const manager = new CartManager("./data/carts.json");

router.post("/", async (req, res) => {
  res.status(201).json(await manager.createCart());
});

router.get("/:cid", async (req, res) => {
  const cart = await manager.getCartById(req.params.cid);
  cart ? res.json(cart) : res.status(404).json({ error: "No encontrado" });
});

router.post("/:cid/product/:pid", async (req, res) => {
  const cart = await manager.addProductToCart(req.params.cid, req.params.pid);
  cart ? res.json(cart) : res.status(404).json({ error: "No encontrado" });
});

module.exports = router;
