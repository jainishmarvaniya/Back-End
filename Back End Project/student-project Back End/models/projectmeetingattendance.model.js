import mongoose from "mongoose";

const projectMeetingAttendanceSchema = new mongoose.Schema(
  {
    ProjectMeetingAttendanceID:{
        type: mongoose.Schema.Types.ObjectId,
        unique: true,
    },
    ProjectMeetingID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ProjectMeetings",
      required: true,
    },

    StudentID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Students",
      required: true,
    },

    IsPresent: {
      type: Boolean,
      required: true,
    },

    AttendanceRemarks: {
      type: String,
      trim: true,
    },

    Description: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: {
      createdAt: "Created",
      updatedAt: "Modified",
    },
    collection: "projectmeetingattendance",
  }
);

projectMeetingAttendanceSchema.pre("save", function () {
  if (!this.ProjectMeetingAttendanceID) {
    this.ProjectMeetingAttendanceID = this._id;
  }
});

const ProjectMeetingAttendance = mongoose.model(
  "ProjectMeetingAttendances",
  projectMeetingAttendanceSchema
);

export default ProjectMeetingAttendance;
