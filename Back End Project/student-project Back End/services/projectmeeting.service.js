import ProjectMeeting from "../models/projectmeeting.model.js";
import mongoose from "mongoose";
import ProjectGroupMember from "../models/projectgroupmember.model.js";
import { createNotification } from "./notification.service.js";

// get all project meetings
export async function getAllProjectMeetings() {
  try {
    const data = await ProjectMeeting.find()
      .populate("GuideStaffID", "StaffName")
      .populate("ProjectGroupID", "ProjectGroupName");
    return {
      error: false,
      data: data,
      message: "Project meetings fetched successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// get project meeting by id
export async function getProjectMeetingByID(id) {
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) return { error: true, message: "Invalid ID format" };
    const data = await ProjectMeeting.findById(id);

    if (!data) {
      return {
        error: true,
        message: "Project meeting not found",
      };
    }

    return {
      error: false,
      data: data,
      message: "Project meeting fetched successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// create project meeting
export async function createProjectMeeting(meetingData) {
  try {
    const meeting = new ProjectMeeting(meetingData);
    const savedMeeting = await meeting.save();

    // Notify all students in the group
    const members = await ProjectGroupMember.find({ ProjectGroupID: savedMeeting.ProjectGroupID });
    
    for (const member of members) {
      await createNotification({
        RecipientID: member.StudentID,
        RecipientModel: 'Students',
        Message: `New meeting scheduled for your group on ${new Date(savedMeeting.MeetingDateTime).toLocaleString()}.`,
        Type: 'Info',
        ActionUrl: '/student/meetings'
      });
    }

    return {
      error: false,
      data: savedMeeting,
      message: "Project meeting created successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// delete project meeting by id
export async function deleteProjectMeeting(id) {
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) return { error: true, message: "Invalid ID format" };
    const data = await ProjectMeeting.findByIdAndDelete(id);

    if (!data) {
      return {
        error: true,
        message: "Project meeting not found",
      };
    }

    return {
      error: false,
      data: data,
      message: "Project meeting deleted successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// update project meeting by id
export async function updateProjectMeeting(id, updateData) {
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) return { error: true, message: "Invalid ID format" };
    const data = await ProjectMeeting.findByIdAndUpdate(
      id,
      updateData,
      { new: true }
    );

    if (!data) {
      return {
        error: true,
        message: "Project meeting not found",
      };
    }

    return {
      error: false,
      data: data,
      message: "Project meeting updated successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

export async function updateProjectMeetingStatus(id, status) {
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) return { error: true, message: "Invalid ID format" };
    const data = await ProjectMeeting.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );
    
    if (!data) {
      return {
        error: true,
        message: "Project meeting not found",
      };
    }

    return {
      error: false,
      data: data,
      message: "Project meeting status updated successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}