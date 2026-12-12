import mongoose from "mongoose";

const projectTypeSchema = new mongoose.Schema(
  {
    ProjectTypeID: {
      type: mongoose.Schema.Types.ObjectId,
      unique: true,
    },
    ProjectTypeName: {
      type: String,
      required: true,
      trim: true,
    },
    Description: {
      type: String,
      trim: true,
    }
  },
  {
    timestamps: {
      createdAt: "Created",
      updatedAt: "Modified",
    },
    collection: "projecttypes"
  }
);

projectTypeSchema.pre("save", function () {
  if (!this.ProjectTypeID) {
    this.ProjectTypeID = this._id;
  }
});

const ProjectType = mongoose.model("ProjectTypes", projectTypeSchema);

export default ProjectType;
