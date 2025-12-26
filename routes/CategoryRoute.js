const express = require("express");
const router = express.Router();

const {
  findAllCategory_Hoea,
  getCategoryById_Hoea,
  createCategory_Hoea,
  updateCategory_Hoea,
  deleteCategory_Hoea,
} = require("../controller/CategoryController");

router.get("/", findAllCategory_Hoea);
router.get("/:id", getCategoryById_Hoea);

router.post("/", createCategory_Hoea);

router.put("/:id", updateCategory_Hoea);

router.delete("/:id", deleteCategory_Hoea);

module.exports = router;
