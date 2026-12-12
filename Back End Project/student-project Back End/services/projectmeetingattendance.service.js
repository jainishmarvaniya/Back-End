import ProjectMeetingAttendance from "../models/projectmeetingattendance.model.js";
import mongoose from "mongoose";
import { createNotification } from "./notification.service.js";

// GET all project meeting attendance records
export async function getAllProjectMeetingAttendance() {
  try {
    const data = await ProjectMeetingAttendance.find()
      .populate("ProjectMeetingID")
      .populate("StudentID");

    return {
      error: false,
      data: data,
      message: "Project meeting attendance fetched successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// GET project meeting attendance by ID
export async function getProjectMeetingAttendanceByID(id) {
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) return { error: true, message: "Invalid ID format" };
    const data = await ProjectMeetingAttendance.findById(id)
      .populate("ProjectMeetingID")
      .populate("StudentID");

    if (!data) {
      return {
        error: true,
        message: "Project meeting attendance not found",
      };
    }

    return {
      error: false,
      data: data,
      message: "Project meeting attendance fetched successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// CREATE project meeting attendance
export async function createProjectMeetingAttendance(attendanceData) {
  try {
    const attendance = new ProjectMeetingAttendance(attendanceData);
    const savedAttendance = await attendance.save();

    // Notify student
    await createNotification({
      RecipientID: savedAttendance.StudentID,
      RecipientModel: 'Students',
      Message: `Your attendance for a meeting has been marked as ${savedAttendance.IsPresent ? 'Present' : 'Absent'}.`,
      Type: savedAttendance.IsPresent ? 'Success' : 'Warning',
      ActionUrl: '/student/meetings'
    });

    return {
      error: false,
      data: savedAttendance,
      message: "Project meeting attendance created successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// UPDATE project meeting attendance by ID
export async function updateProjectMeetingAttendance(id, updateData) {
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) return { error: true, message: "Invalid ID format" };
    const data = await ProjectMeetingAttendance.findByIdAndUpdate(
      id,
      updateData,
      { new: true }
    );

    if (!data) {
      return {
        error: true,
        message: "Project meeting attendance not found",
      };
    }

    // Notify student
    await createNotification({
      RecipientID: data.StudentID,
      RecipientModel: 'Students',
      Message: `Your attendance status has been updated to ${data.IsPresent ? 'Present' : 'Absent'}.`,
      Type: data.IsPresent ? 'Success' : 'Warning',
      ActionUrl: '/student/meetings'
    });

    return {
      error: false,
      data: data,
      message: "Project meeting attendance updated successfully",
    };
  } catch (error) {
      return {
      error: true,
      message: error.message,
    };
  }
}

// DELETE project meeting attendance by ID
export async function deleteProjectMeetingAttendance(id) {
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) return { error: true, message: "Invalid ID format" };
    const data = await ProjectMeetingAttendance.findByIdAndDelete(id);

    if (!data) {
      return {
        error: true,
        message: "Project meeting attendance not found",
      };
    }

    return {
      error: false,
      data: data,
      message: "Project meeting attendance deleted successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}
