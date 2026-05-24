import express from "express";
import authMiddleware from "../middleware/auth.js";
import adminAuthMiddleware from "../middleware/adminAuth.js";
import { listOrders, placeOrder, updateOrderStatus, userOrders, verifyPayment, getDashboardStats, cancelOrder } from "../Controllers/orderControler.js";

const orderRoute = express.Router();

orderRoute.post("/place",authMiddleware,placeOrder);
orderRoute.post("/verify",verifyPayment);
orderRoute.post("/userorders",authMiddleware,userOrders);
orderRoute.get("/list", adminAuthMiddleware, listOrders);
orderRoute.post("/status", adminAuthMiddleware, updateOrderStatus)
orderRoute.get("/stats", adminAuthMiddleware, getDashboardStats);
orderRoute.get("/user/:userId", authMiddleware, userOrders);
orderRoute.post("/cancel", authMiddleware, cancelOrder);

export default orderRoute;