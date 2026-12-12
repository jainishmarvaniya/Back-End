import mongoose from "mongoose";

const projectGroupMemberSchema = new mongoose.Schema(
  {
     ProjectGroupMemberID: {
      type: mongoose.Schema.Types.ObjectId,
      unique: true,
     },
     ProjectGroupID: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "ProjectGroups",
    },
    StudentID: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "Students",
    },
    IsGroupLeader: {
      type: Number,
      enum: [0, 1],
      default: 0,
    },
    StudentCGPA: {
      type: Number,
      min: 0,
      max: 10,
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
    collection: "projectgroupmembers",
  }
);

projectGroupMemberSchema.pre("save", function () {
  if (!this.ProjectGroupMemberID) {
    this.ProjectGroupMemberID = this._id;
  }
});

const ProjectGroupMember = mongoose.model(
  "ProjectGroupMembers",
  projectGroupMemberSchema
);

export default ProjectGroupMember;
