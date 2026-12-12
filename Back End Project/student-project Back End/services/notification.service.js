import Notification from "../models/notification.model.js";
import mongoose from "mongoose";

// Create a notification
export async function createNotification(notificationData) {
  try {
    const notification = new Notification(notificationData);
    const savedNotification = await notification.save();
    return {
      error: false,
      data: savedNotification,
      message: "Notification created successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// Get notifications for a specific user
export async function getNotificationsForUser(userId) {
  try {
    const data = await Notification.find({ RecipientID: userId })
      .sort({ Created: -1 })
      .limit(50);
    return {
      error: false,
      data: data,
      message: "Notifications fetched successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// Mark notification as read
export async function markAsRead(notificationId) {
  try {
    const data = await Notification.findByIdAndUpdate(
      notificationId,
      { IsRead: true },
      { new: true }
    );
    if (!data) {
      return {
        error: true,
        message: "Notification not found",
      };
    }
    return {
      error: false,
      data: data,
      message: "Notification marked as read",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// Mark all as read for a user
export async function markAllAsRead(userId) {
  try {
    await Notification.updateMany(
      { RecipientID: userId, IsRead: false },
      { IsRead: true }
    );
    return {
      error: false,
      message: "All notifications marked as read",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// Delete a notification
export async function deleteNotification(notificationId) {
  try {
    const data = await Notification.findByIdAndDelete(notificationId);
    if (!data) {
      return {
        error: true,
        message: "Notification not found",
      };
    }
    return {
      error: false,
      data: data,
      message: "Notification deleted successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}
