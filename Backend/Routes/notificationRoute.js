import express from "express";
import {
  getNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification,
} from "../Controllers/notificationController.js";

const notificationRouter = express.Router();

notificationRouter.get("/", getNotifications);
notificationRouter.put("/read-all", markAllAsRead);
notificationRouter.put("/:id/read", markAsRead);
notificationRouter.delete("/:id", deleteNotification);

export default notificationRouter;
