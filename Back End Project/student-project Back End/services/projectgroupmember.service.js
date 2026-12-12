import ProjectGroupMember from "../models/projectgroupmember.model.js";
import mongoose from "mongoose";
import { createNotification } from "./notification.service.js";

// get all project group members
export async function getAllProjectGroupMembers() {
  try {
    const data = await ProjectGroupMember.find();
    return {
      error: false,
      data: data,
      message: "Project group members fetched successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// get project group member by id
export async function getProjectGroupMemberByID(id) {
  try {
    const filter = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { ProjectGroupMemberID: id };
    const data = await ProjectGroupMember.findOne(filter);

    if (!data) {
      return {
        error: true,
        message: "Project group member not found",
      };
    }

    return {
      error: false,
      data: data,
      message: "Project group member fetched successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// create project group member
export async function createProjectGroupMember(projectGroupMemberData) {
  try {
    const projectGroupMember = new ProjectGroupMember(projectGroupMemberData);
    const savedProjectGroupMember = await projectGroupMember.save();

    // Notify student
    await createNotification({
      RecipientID: savedProjectGroupMember.StudentID,
      RecipientModel: 'Students',
      Message: `You have been assigned to a new project group.`,
      Type: 'Info',
      ActionUrl: '/student/projects'
    });

    return {
      error: false,
      data: savedProjectGroupMember,
      message: "Project group member created successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// delete project group member by id
export async function deleteProjectGroupMember(id) {
  try {
    const filter = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { ProjectGroupMemberID: id };
    const data = await ProjectGroupMember.findOneAndDelete(filter);

    if (!data) {
      return {
        error: true,
        message: "Project group member not found",
      };
    }

    return {
      error: false,
      data: data,
      message: "Project group member deleted successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// update project group member by id
export async function updateProjectGroupMember(id, updateData) {
  try {
    const filter = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { ProjectGroupMemberID: id };
    const data = await ProjectGroupMember.findOneAndUpdate(
      filter,
      updateData,
      { new: true }
    );

    if (!data) {
      return {
        error: true,
        message: "Project group member not found",
      };
    }

    return {
      error: false,
      data: data,
      message: "Project group member updated successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}
