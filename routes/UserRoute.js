const express = require("express");
const router = express.Router();

const {
  findAllUser_Hoea,
  findUserById_Hoea,
  createUser_Hoea,
  UpdateUser_Hoea,
  DeleteUser_Hoea,
} = require("../controller/UserController");

router.get("/", findAllUser_Hoea);
router.get("/:id", findUserById_Hoea);

router.post("/", createUser_Hoea);

router.put("/:id", UpdateUser_Hoea);

router.delete("/:id", DeleteUser_Hoea);

module.exports = router;
