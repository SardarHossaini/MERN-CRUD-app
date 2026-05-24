import express from "express";
import { create, getAllUsers, getUser } from "../controller/userController.js";

const route = express.Router();

route.post("/user", create);
route.get("/users", getAllUsers);
route.get("/user/:id", getUser);

export default route;
