import Student from "../models/student.model.js";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import {getByStuName} from "../middlewares/student.midd.js";

// get all students
export async function getAllStudents() {
  console.log("Fetching all students...");
  try {
    const data = await Student.find();
    return {
      error: false,
      data: data,
      message: "Students fetched successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// get student by id
export async function getStudentByID(id) {
  try {
    const filter = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { StudentID: id };
    const data = await Student.findOne(filter);
    console.log("Fetched student data:", data);

    if (!data) {
      return {
        error: true,
        message: "Student not found",
      };
    }

    return {
      error: false,
      data: data,
      message: "Student fetched successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// create student
export async function createStudent(studentData) {
  try {
    const student = new Student(studentData);
    const savedStudent = await student.save();

    return {
      error: false,
      data: savedStudent,
      message: "Student created successfully",
    };
  } catch (error) {
    // Improve validation error formatting (e.g., missing required fields)
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return {
        error: true,
        message: messages.join("; "),
      };
    }

    return {
      error: true,
      message: error.message,
    };
  }
}

// delete student by id
export async function deleteStudent(id) {
  try {
    const filter = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { StudentID: id };
    const data = await Student.findOneAndDelete(filter);

    if (!data) {
      return {
        error: true,
        message: "Student not found",
      };
    }

    return {
      error: false,
      data: data,
      message: "Student deleted successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// update student by id
export async function updateStudent(id, updateData) {
  console.log("Updating student with ID:", id);
  console.log("Update data:", updateData);
  try {
    const filter = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { StudentID: id };
    const data = await Student.findOneAndUpdate(filter, updateData, { new: true });

    if (!data) {
      return {
        error: true,
        message: "Student not found",
      };
    }

    return {
      error: false,
      data: data,
      message: "Student updated successfully",
    };
  } catch (error) {
    console.error("Error updating student:", error);
    return {
      error: true,
      message: error.message,
    };
  }
}

//get student by department
export async function getStudentsByDepartment(department) {
  try {
    const data = await Student.find({ Department: department }); 
    return {
      error: false,
      data: data,
      message: "Students fetched successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// get student by name (for login)
export async function getByStudentName(name) {
  try {
    if (!name) return null;

    // Use case-insensitive matching to avoid login failures due to name casing.
    const escapeRegExp = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const nameRegex = new RegExp(`^${escapeRegExp(String(name).trim())}$`, "i");

    const data = await Student.findOne({ StudentName: nameRegex });
    return data;
  } catch (error) {
    return false;
  }
}

// check login
export async function checkLogin(formData) {
  try {
    const getFieldValue = (obj, keys) => {
      if (!obj || typeof obj !== "object") return undefined;

      // Direct match (case-sensitive)
      for (const key of keys) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
          const value = obj[key];
          if (typeof value === "string") return value;
        }
      }

      // Try lower-case keys to support different casing
      const lowerKeys = Object.keys(obj).reduce((acc, k) => {
        acc[k.toLowerCase()] = obj[k];
        return acc;
      }, {});

      for (const key of keys) {
        const lower = key.toLowerCase();
        if (Object.prototype.hasOwnProperty.call(lowerKeys, lower)) {
          const value = lowerKeys[lower];
          if (typeof value === "string") return value;
        }
      }

      // Search nested objects (common wrappers like { student: {...} } or { data: {...} })
      const nestedKeys = ["student", "data", "credentials", "body", "payload"];
      for (const nested of nestedKeys) {
        if (obj[nested] && typeof obj[nested] === "object") {
          const nestedValue = getFieldValue(obj[nested], keys);
          if (nestedValue) return nestedValue;
        }
      }

      return undefined;
    };

    const studentNameRaw = getFieldValue(formData, [
      "name",
      "StudentName",
      "studentName",
      "username",
      "userName",
    ]);

    const passwordRaw = getFieldValue(formData, [
      "password",
      "Password",
      "pass",
      "Pass",
      "pwd",
    ]);

    const studentName = typeof studentNameRaw === "string" ? studentNameRaw.trim() : studentNameRaw;
    const password = typeof passwordRaw === "string" ? passwordRaw.trim() : passwordRaw;

    if (!studentName || !password) {
      return {
        error: true,
        message: "Student name and password are required",
      };
    }

    const data = await getByStudentName(studentName);
    
    if (!data || !data._id) {
      return {
        error: true,
        message: "Student name or password is incorrect",
      };
    }

    if (!data.StudentID || !data.StudentName) {
      return {
        error: true,
        message: "Invalid student record",
      };
    }

    const dbPassword = (data.Password || "").trim();
    const formPassword = (password || "").trim();
    
    if (!dbPassword || dbPassword !== formPassword) {
      return {
        error: true,
        message: "Student name or password is incorrect",
      };
    }

    const token = jwt.sign(
      {
        _id: data._id,
        StudentName: data.StudentName,
        StudentID: data.StudentID,
        type: "student"
      },
      "shhhhh"
    );

    return {
      error: false,
      data: {
        token: token,
        _id: data._id,
        StudentName: data.StudentName,
        StudentID: data.StudentID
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

// get student by name
export async function getStudentByName(name) {
  try{
       const data = await Student.findOne({ StudentName: name }); 
    if (!data) {
      return {
        error: true,
        message: "Student not found",
      };
    }
    return {
      error: false,
      data: data,
      message: "Student fetched successfully",
    };
  }
  catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// student registration
export async function registerStudent(studentData) {
  try {
    const existingStudent = await Student.findOne({ StudentName: studentData.StudentName });
    if (existingStudent) {
      return {
        error: true,
        message: "Student name already exists",
      };
    } else {
      const student = new Student(studentData);
      const savedStudent = await student.save();
      return {
        error: false,
        data: savedStudent,
        message: "Student registered successfully",
      };
    }
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

const SECRET = "shhhhh";
export async function checkStudentLogin(formData) {
  try {

    const studentName = formData.name || formData.StudentName;
    const password = formData.password || formData.Password;

    if (!studentName || !password) {
      return {
        error: true,
        message: "Student name and password are required"
      };
    }

    const data = await getByStuName(studentName);

    if (!data) {
      return {
        error: true,
        message: "Student name or password is incorrect"
      };
    }

    if ((data.Password || "").trim() !== password.trim()) {
      return {
        error: true,
        message: "Student name or password is incorrect"
      };
    }

    const token = jwt.sign(
      {
        _id: data._id,
        StudentName: data.StudentName,
        StudentID: data.StudentID,
        type: "student"
      },
      SECRET
    );

    return {
      error: false,
      data: {
        token: token,
        _id: data._id,
        StudentName: data.StudentName,
        StudentID: data.StudentID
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
