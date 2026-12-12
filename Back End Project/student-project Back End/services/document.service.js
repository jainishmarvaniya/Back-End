import Document from "../models/document.model.js";
import mongoose from "mongoose";
import fs from "fs";
import { createNotification } from "./notification.service.js";

// Get all documents (optionally filtered by student)
export async function getAllDocuments(filter = {}) {
  try {
    const data = await Document.find(filter).populate("StudentID", "StudentName");
    return {
      error: false,
      data: data,
      message: "Documents fetched successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// Get document by ID
export async function getDocumentByID(id) {
  try {
    const filter = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { DocumentID: id };
    const data = await Document.findOne(filter).populate("StudentID", "StudentName");

    if (!data) {
      return {
        error: true,
        message: "Document not found",
      };
    }

    return {
      error: false,
      data: data,
      message: "Document fetched successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// Create document
export async function createDocument(documentData) {
  try {
    const document = new Document(documentData);
    const savedDocument = await document.save();

    // Notify student if assigned
    if (savedDocument.StudentID) {
      await createNotification({
        RecipientID: savedDocument.StudentID,
        RecipientModel: 'Students',
        Message: `Document "${savedDocument.DocumentName}" has been uploaded successfully.`,
        Type: 'Success',
        ActionUrl: '/student/documents'
      });
    }

    return {
      error: false,
      data: savedDocument,
      message: "Document created successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// Delete document by ID
export async function deleteDocument(id) {
  try {
    const filter = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { DocumentID: id };
    const data = await Document.findOneAndDelete(filter);

    if (!data) {
      return {
        error: true,
        message: "Document not found",
      };
    }

    // Also delete physical file if it exists
    if (data.FilePath && fs.existsSync(data.FilePath)) {
      try {
        fs.unlinkSync(data.FilePath);
      } catch (err) {
        console.error("Error deleting physical file:", err);
      }
    }

    return {
      error: false,
      data: data,
      message: "Document deleted successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}

// Update document by ID
export async function updateDocument(id, updateData) {
  try {
    const filter = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { DocumentID: id };
    const data = await Document.findOneAndUpdate(
      filter,
      updateData,
      { new: true }
    );

    if (!data) {
      return {
        error: true,
        message: "Document not found",
      };
    }

    return {
      error: false,
      data: data,
      message: "Document updated successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: error.message,
    };
  }
}
