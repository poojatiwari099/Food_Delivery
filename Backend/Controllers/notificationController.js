import notificationModel from "../models/notificationModel.js";

// Fetch all notifications (latest first)
const getNotifications = async (req, res) => {
  try {
    const notifications = await notificationModel.find({}).sort({ createdAt: -1 });
    res.json({ success: true, data: notifications });
  } catch (error) {
    console.error("Error in getNotifications:", error);
    res.status(500).json({ success: false, message: "Error in fetching notifications" });
  }
};

// Mark a single notification as read
const markAsRead = async (req, res) => {
  const { id } = req.params;
  try {
    const notification = await notificationModel.findByIdAndUpdate(
      id,
      { isRead: true },
      { new: true }
    );
    if (!notification) {
      return res.status(404).json({ success: false, message: "Notification not found" });
    }
    res.json({ success: true, message: "Notification marked as read", data: notification });
  } catch (error) {
    console.error("Error in markAsRead:", error);
    res.status(500).json({ success: false, message: "Error in marking notification as read" });
  }
};

// Mark all notifications as read
const markAllAsRead = async (req, res) => {
  try {
    await notificationModel.updateMany({ isRead: false }, { isRead: true });
    res.json({ success: true, message: "All notifications marked as read" });
  } catch (error) {
    console.error("Error in markAllAsRead:", error);
    res.status(500).json({ success: false, message: "Error in marking all notifications as read" });
  }
};

// Delete a notification
const deleteNotification = async (req, res) => {
  const { id } = req.params;
  try {
    const notification = await notificationModel.findByIdAndDelete(id);
    if (!notification) {
      return res.status(404).json({ success: false, message: "Notification not found" });
    }
    res.json({ success: true, message: "Notification deleted successfully" });
  } catch (error) {
    console.error("Error in deleteNotification:", error);
    res.status(500).json({ success: false, message: "Error in deleting notification" });
  }
};

export { getNotifications, markAsRead, markAllAsRead, deleteNotification };
