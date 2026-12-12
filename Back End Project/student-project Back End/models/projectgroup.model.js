import mongoose from "mongoose";

const projectGroupSchema = new mongoose.Schema(
  {
    ProjectGroupID: {
      type: mongoose.Schema.Types.ObjectId,
      unique: true,
    },
    ProjectGroupName: String,
    ProjectTypeID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ProjectTypes",
    },
    GuideStaffName: String,
    ProjectTitle: String,
    ProjectArea: String,
    ProjectDescription: String,
    AverageCPI: Number,
    ConvenerStaffID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Staffs",
    },
    ExpertStaffID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Staffs",
    },
    Description: String,
    Approve: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: {
      createdAt: "Created",
      updatedAt: "Modified",
    },
    collection: "projectgroups",
  }
);

projectGroupSchema.pre("save", function () {
  if (!this.ProjectGroupID) {
    this.ProjectGroupID = this._id;
  }
});

export default mongoose.model("ProjectGroups", projectGroupSchema);
