import express from "express";
import { adminLogin } from "../Controllers/adminController.js";

const adminRouter = express.Router();

// POST /api/admin/login
adminRouter.post("/login", adminLogin);

export default adminRouter;
