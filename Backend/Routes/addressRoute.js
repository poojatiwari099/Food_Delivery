import express from "express";
import { addAddress, getAddresses, updateAddress, deleteAddress } from "../Controllers/addressController.js";
import authMiddleware from "../middleware/auth.js";

const addressRouter = express.Router();

addressRouter.post("/add", authMiddleware, addAddress);
addressRouter.get("/:userId", authMiddleware, getAddresses);
addressRouter.put("/:id", authMiddleware, updateAddress);
addressRouter.delete("/:id", authMiddleware, deleteAddress);

export default addressRouter;
