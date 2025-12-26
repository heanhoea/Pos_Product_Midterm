const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload");

const {
  findAllProduct_Hoea,
  findProductById_Hoea,
  createProduct_Hoea,
  UpdateProduct_Hoea,
  DeleteProduct_Hoea,
} = require("../controller/ProductController");

router.get("/", findAllProduct_Hoea);
router.get("/:id", findProductById_Hoea);

router.post("/", upload.single("Product_Img"), createProduct_Hoea);

router.put("/:id", upload.single("Product_Img"), UpdateProduct_Hoea);

router.delete("/:id", DeleteProduct_Hoea);

module.exports = router;
