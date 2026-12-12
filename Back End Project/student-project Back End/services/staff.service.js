import Staff from "../models/staff.model.js";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { getStaffName } from "../middlewares/staff.midd.js";


// get staff by name
export async function getByStaffName(staffName) {
  try {
    const data = await Staff.findOne({ StaffName: staffName });
    return data;
  } catch (error) {
    console.error("Error finding staff by name:", error);
    return null;
  }
}

// get all staff
export async function getAllStaff() {
  try {
    const data = await Staff.find();
    return {
      error: false,
      data: data,
      message: "Staff fetched successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// get staff by id
export async function getStaffByID(id) {
  try {
    const filter = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { StaffID: id };
    const data = await Staff.findOne(filter);

    if (!data) {
      return {
        error: true,
        message: "Staff not found",
      };
    }

    return {
      error: false,
      data: data,
      message: "Staff fetched successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// create staff
export async function createStaff(staffData) {
  try {
    const staff = new Staff(staffData);
    const savedStaff = await staff.save();

    return {
      error: false,
      data: savedStaff,
      message: "Staff created successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// delete staff by id
export async function deleteStaff(id) {
  try {
    const filter = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { StaffID: id };
    const data = await Staff.findOneAndDelete(filter);

    if (!data) {
      return {
        error: true,
        message: "Staff not found",
      };
    }

    return {
      error: false,
      data: data,
      message: "Staff deleted successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// update staff by id
export async function updateStaff(id, updateData) {
  try {
    const filter = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { StaffID: id };
    const data = await Staff.findOneAndUpdate(filter, updateData, { new: true });

    if (!data) {
      return {
        error: true,
        message: "Staff not found",
      };
    }

    return {
      error: false,
      data: data,
      message: "Staff updated successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

//staff login
export async function checkLogin(formData) {
  try {
    const StaffName = formData.name || formData.StaffName;
    const password = formData.password || formData.Password;


    if (!StaffName || !password) {
      return {
        error: true,
        message: "Staff name and password are required",
      };
    }

    const data = await getByStaffName(StaffName);

    if (!data || !data._id) {
      return {
        error: true,
        message: "Staff name or password is incorrect",
      };
    }

    // Validate that it's a valid staff record (must have StaffID and StaffName)
    if (!data.StaffID || !data.StaffName) {
      return {
        error: true,
        message: "Invalid staff record",
      };
    }

    const dbPassword = (data.Password || "").trim();
    const formPassword = (password || "").trim();

    if (!dbPassword || dbPassword !== formPassword) {
      return {
        error: true,
        message: "Staff name or password is incorrect",
      };
    }

    const token = jwt.sign(
      {
        _id: data._id,
        StaffName: data.StaffName,
        StaffID: data.StaffID,
        type: "staff"
      },
      "shhhhh"
    );

    return {
      error: false,
      data: {
        token: token,
        _id: data._id,
        StaffName: data.StaffName,
        StaffID: data.StaffID
      },
      message: "Login successful",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

//get staff by name
export async function getStaffByName(name) {
  try {
    const data = await Staff.findOne({ StaffName: name });
    return data;
  }
  catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}


//staff registration
export async function registerStaff(staffData) {
  try {
    const existingStaff = await getByStaffName(staffData.StaffName);
    if (existingStaff) {
      return {
        error: true,
        message: "Staff name already exists",
      };
    }
    const staff = new Staff(staffData);
    const savedStaff = await staff.save();
    return {
      error: false,
      data: savedStaff,
      message: "Staff registered successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}


const SECRET = "shhhhh";
export async function checkStaffLogin(formData) {
  try {

    const staffName = formData.name || formData.StaffName;
    const password = formData.password || formData.Password;

    if (!staffName || !password) {
      return {
        error: true,
        message: "Staff name and password are required"
      };
    }

    const data = await getStaffName(staffName);

    if (!data) {
      return {
        error: true,
        message: "Staff name or password is incorrect"
      };
    }

    if ((data.Password || "").trim() !== password.trim()) {
      return {
        error: true,
        message: "Staff name or password is incorrect"
      };
    }

    const token = jwt.sign(
      {
        _id: data._id,
        StaffName: data.StaffName,
        StaffID: data.StaffID,
        type: "staff"
      },
      SECRET
    );

    return {
      error: false,
      data: {
        token: token,
        _id: data._id,
        StaffName: data.StaffName,
        StaffID: data.StaffID
      },
      message: "Login successful"
    };

  } catch (error) {
    return {
      error: true,
      message: error.message
    };
  }
}