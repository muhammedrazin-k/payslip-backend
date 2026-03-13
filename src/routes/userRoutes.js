const express = require("express");
const {
  createUsercontroller,
  getUsercontroller,
  getOneUserController,
  updateUserController,
  deleteUserController,
} = require("../controller/userController");

const router = express.Router();

router.post("/create-user", createUsercontroller),
router.get("/get-user", getUsercontroller);
router.get("/get-user/:id", getOneUserController);
router.put("/update-user/:id", updateUserController);
router.delete("/delete-user/:id", deleteUserController);

module.exports = router;
