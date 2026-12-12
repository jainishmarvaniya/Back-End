import express from "express";
import {
  getNotificationsForUser,
  markAsRead,
  markAllAsRead,
  deleteNotification
} from "../services/notification.service.js";

const router = express.Router();

// Get notifications for a user
router.get("/user/:userId", async (req, res) => {
  const result = await getNotificationsForUser(req.params.userId);
  res.json(result);
});

// Mark a single notification as read
router.put("/read/:id", async (req, res) => {
  const result = await markAsRead(req.params.id);
  res.json(result);
});

// Mark all notifications as read for a user
router.put("/read-all/:userId", async (req, res) => {
  const result = await markAllAsRead(req.params.userId);
  res.json(result);
});

// Delete a notification
router.delete("/id/:id", async (req, res) => {
  const result = await deleteNotification(req.params.id);
  res.json(result);
});

export default router;
