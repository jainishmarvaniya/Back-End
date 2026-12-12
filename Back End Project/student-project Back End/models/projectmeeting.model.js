import mongoose from "mongoose";

const projectMeetingSchema = new mongoose.Schema(
  {
    projectMeetingID: {
        type: mongoose.Schema.Types.ObjectId,
        unique: true,
    },
    ProjectGroupID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ProjectGroups",
      required: true,
    },

    GuideStaffID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Staffs",
      required: true,
    },

    MeetingDateTime: {
      type: Date,
      required: true,
    },

    MeetingPurpose: {
      type: String,
      required: true,
      trim: true,
    },

    MeetingLocation: {
      type: String,
      trim: true,
    },

    MeetingNotes: {
      type: String,
      trim: true,
    },

    MeetingStatus: {
      type: String,
      enum: ["Scheduled", "Completed", "Cancelled", "Pending", "Postponed"],
      default: "Scheduled",
    },

    MeetingStatusDescription: {
      type: String,
      trim: true,
    },

    MeetingStatusDatetime: {
      type: Date,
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
    collection: "projectmeetings",
  }
);

projectMeetingSchema.pre("save", function () {
  if (!this.projectMeetingID) {
    this.projectMeetingID = this._id;
  }
});

const ProjectMeeting = mongoose.model("ProjectMeetings", projectMeetingSchema);

export default ProjectMeeting;
