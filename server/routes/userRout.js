import express from "express";
import {
  create,
  getAllUsers,
  getUser,
  updateUser,
  deleteUser,
} from "../controller/userController.js";

const route = express.Router();

route.post("/user", create);
route.put("/user/:id", updateUser);
route.get("/users", getAllUsers);
route.get("/user/:id", getUser);
route.delete("/user/:id", deleteUser);

export default route;
