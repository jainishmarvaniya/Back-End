import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    StudentID: {
      type: Number,
      unique: true,
      index: true,
    },

    StudentName: {
      type: String,
      required: true,
      trim: true,
    },

    Phone: {
      type: String,
      trim: true,
    },

    Email: {
      type: String,
      trim: true,
      lowercase: true,
    },

    Description: {
      type: String,
      trim: true,
    },
    Password: {
      type: String,
      required: true,
    },
    Department: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: {
      createdAt: "Created",
      updatedAt: "Modified",
    },
    collection: "students"
  }
);

studentSchema.pre("save", async function () {
  if (!this.StudentID) {
    try {
      const lastStudent = await mongoose.model("Students").findOne({}, {}, { sort: { StudentID: -1 } });
      this.StudentID = lastStudent && lastStudent.StudentID ? lastStudent.StudentID + 1 : 1;
    } catch (error) {
      throw error;
    }
  }
});

const Student = mongoose.model("Students", studentSchema);

export default Student;
