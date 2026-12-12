import mongoose from "mongoose";

const documentSchema = new mongoose.Schema(
  {
    DocumentID: {
      type: mongoose.Schema.Types.ObjectId,
      unique: true,
    },
    DocumentName: {
      type: String,
      required: true,
      trim: true,
    },
    DocumentType: {
      type: String,
      required: true,
      enum: ["PDF", "DOCX", "PPTX", "ZIP", "IMG"],
    },
    FileSize: {
      type: String,
      trim: true,
    },
    Status: {
      type: String,
      enum: ["Draft", "Submitted", "Approved", "Rejected"],
      default: "Draft",
    },
    StudentID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Students",
      required: false,
    },
    Description: {
      type: String,
      trim: true,
    },
    FilePath: {
      type: String,
    },
    OriginalName: {
      type: String,
    },
  },
  {
    timestamps: {
      createdAt: "Created",
      updatedAt: "Modified",
    },
    collection: "documents",
  }
);

documentSchema.pre("save", function () {
  if (!this.DocumentID) {
    this.DocumentID = this._id;
  }
});

const Document = mongoose.model("Documents", documentSchema);

export default Document;
