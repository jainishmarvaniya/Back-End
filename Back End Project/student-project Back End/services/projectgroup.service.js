import ProjectGroup from "../models/projectgroup.model.js";
import mongoose from "mongoose";

// get all project groups
export async function getAllProjectGroups() {
  try {
    const data = await ProjectGroup.find();
    return {
      error: false,
      data: data,
      message: "Project groups fetched successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// get project group by id
export async function getProjectGroupByID(id) {
  try {
    const filter = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { ProjectGroupID: id };
    const data = await ProjectGroup.findOne(filter);

    if (!data) {
      return {
        error: true,
        message: "Project group not found",
      };
    }

    return {
      error: false,
      data: data,
      message: "Project group fetched successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// create project group
export async function createProjectGroup(projectGroupData) {
  try {
    const projectGroup = new ProjectGroup(projectGroupData);
    const savedProjectGroup = await projectGroup.save();

    return {
      error: false,
      data: savedProjectGroup,
      message: "Project group created successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// delete project group by id
export async function deleteProjectGroup(id) {
  try {
    const filter = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { ProjectGroupID: id };
    const data = await ProjectGroup.findOneAndDelete(filter);

    if (!data) {
      return {
        error: true,
        message: "Project group not found",
      };
    }

    return {
      error: false,
      data: data,
      message: "Project group deleted successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// update project group by id
export async function updateProjectGroup(id, updateData) {
  try {
    const filter = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { ProjectGroupID: id };
    const data = await ProjectGroup.findOneAndUpdate(
      filter,
      updateData,
      { new: true }
    );

    if (!data) {
      return {
        error: true,
        message: "Project group not found",
      };
    }

    return {
      error: false,
      data: data,
      message: "Project group updated successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

//approve project group by id
export async function approveProjectGroup(id,updateData) {
  try {
    const filter = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { ProjectGroupID: id };
    const data = await ProjectGroup.findOneAndUpdate(
      filter,
      { ...updateData, Approve: true },
      { new: true }
    ); 
    return {
      error: false,
      data: data,
      message: "Project group approved successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}
