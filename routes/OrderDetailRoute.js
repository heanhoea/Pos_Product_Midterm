const express = require("express");
const router = express.Router();

const {
  findAllOrderDetail_Hoea,
  findAllOrderDetailID_Hoea,
  createOrderDetail_Hoea,
  UpdateOrderDetail_Hoea,
  DeleteOrderDetail_Hoea,
} = require("../controller/OrderDetailCOntroller");

router.get("/", findAllOrderDetail_Hoea);
router.get("/:id", findAllOrderDetailID_Hoea);

router.post("/", createOrderDetail_Hoea);

router.put("/:id", UpdateOrderDetail_Hoea);

router.delete("/:id", DeleteOrderDetail_Hoea);

module.exports = router;
