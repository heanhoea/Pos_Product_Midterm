const express = require("express");
const router = express.Router();

const {
  findAllOrder_Hoea,
  findAllOrderID_Hoea,
  createOrder_Hoea,
  UpdateOrder_Hoea,
  DeleteOrder_Hoea,
} = require("../controller/OrderController");

router.get("/", findAllOrder_Hoea);
router.get("/:id", findAllOrderID_Hoea);

router.post("/", createOrder_Hoea);

router.put("/:id", UpdateOrder_Hoea);

router.delete("/:id", DeleteOrder_Hoea);

module.exports = router;
