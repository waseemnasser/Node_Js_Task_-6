const express = require("express");
const checkProduct = require("../middlewares/route.middleware");
const router = express.Router();
const productController = require("../controllers/product.controller");

router.get("/", productController.getAll);

router.get("/:id", [checkProduct], productController.getById);

router.post("/", productController.add);

router.put("/:id", [checkProduct], productController.update);

router.delete("/:id", [checkProduct], productController.remove);

module.exports = router;