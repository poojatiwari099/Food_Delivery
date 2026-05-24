import express from "express";
import { addToWishlist, removeFromWishlist, getWishlist } from "../Controllers/wishlistController.js";
import authMiddleware from "../middleware/auth.js";

const wishlistRouter = express.Router();

wishlistRouter.post("/add", authMiddleware, addToWishlist);
wishlistRouter.post("/remove", authMiddleware, removeFromWishlist);
wishlistRouter.get("/get", authMiddleware, getWishlist);


export default wishlistRouter;
