import ProjectType from "../models/projectType.model.js";
import mongoose from "mongoose";

// get all project types
export async function getAllProjectTypes() {
  try {
    const data = await ProjectType.find();
    return {
      error: false,
      data: data,
      message: "Project types fetched successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// get project type by id
export async function getProjectTypeByID(id) {
  try {
    const filter = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { ProjectTypeID: id };
    const data = await ProjectType.findOne(filter);
    if (!data) {
      return {
        error: true,
        message: "Project Type not found",
      };
    }
    return {
      error: false,
      data: data,
      message: "Project type fetched successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// create project type
export async function createProjectType(projectTypeData) {
  try {
    const projectType = new ProjectType(projectTypeData);
    const savedProjectType = await projectType.save();
    return {
      error: false,
      data: savedProjectType,
      message: "Project type created successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// delete project type by id
export async function deleteProjectType(id) {
  try {
    const filter = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { ProjectTypeID: id };
    const data = await ProjectType.findOneAndDelete(filter);

    if (!data) {
      return {
        error: true,
        message: "Project Type not found",
      };
    }

    return {
      error: false,
      data: data,
      message: "Project type deleted successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// update project type by id
export async function updateProjectType(id, updateData) {
  try {
    const filter = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { ProjectTypeID: id };
    const data = await ProjectType.findOneAndUpdate(filter, updateData, { new: true });

    if (!data) {  
      return {
        error: true,
        message: "Project Type not found",
      };
    }
    return {
      error: false,
      data: data,
      message: "Project type updated successfully",
    };
  }
  catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

//search and pagination 
export async function searchProjectTypes(queryParams) {
  try {
    const { n, page = 1, limit = 5 } = queryParams;
    let filter = {};
    if (n) {
      filter.ProjectTypeName = { $regex: n, $options: "i" };
    }
    const skip = (page - 1) * limit;
    const data = await ProjectType.find(filter)
      .skip(skip)
      .limit(parseInt(limit));
    const total = await ProjectType.countDocuments(filter);
    return {
      error: false,
      data: {
        totalRecords: total,
        page: Number(page),
        limit: Number(limit),
        data,
      },
      message: "Project types fetched successfully",
    };
  }
  catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}



