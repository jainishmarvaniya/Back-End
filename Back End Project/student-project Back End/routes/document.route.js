import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import {
  getAllDocuments,
  getDocumentByID,
  createDocument,
  updateDocument,
  deleteDocument
} from "../services/document.service.js";
import Document from "../models/document.model.js";

const DocumentRouter = express.Router();

// Configure multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = "uploads/";
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// GET all documents (student can filter by their ID in query)
DocumentRouter.get("/", async (req, res) => {
    const filter = {};
    if (req.query.studentId) {
        filter.StudentID = req.query.studentId;
    }
    const result = await getAllDocuments(filter);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

// GET document by ID
DocumentRouter.get("/id/:id", async (req, res) => {
    const result = await getDocumentByID(req.params.id);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

// DOWNLOAD document file
DocumentRouter.get("/download/id/:id", async (req, res) => {
    try {
        const doc = await Document.findById(req.params.id);
        if (!doc || !doc.FilePath) {
            return res.status(404).json({ error: true, message: "File not found" });
        }
        
        if (!fs.existsSync(doc.FilePath)) {
            return res.status(404).json({ error: true, message: "Physical file missing" });
        }

        res.download(doc.FilePath, doc.OriginalName || doc.DocumentName);
    } catch (error) {
        res.status(500).json({ error: true, message: error.message });
    }
});

// POST create a new document with file upload
DocumentRouter.post("/", upload.single("file"), async (req, res) => {
    try {
        console.log("Document Upload Request Body:", req.body);
        console.log("Document Upload Request File:", req.file);

        const documentData = {
            ...req.body,
            DocumentName: req.body.DocumentName || (req.file ? req.file.originalname : "Untitled"),
            OriginalName: req.file ? req.file.originalname : null,
            FilePath: req.file ? req.file.path : null,
            FileSize: req.file ? (req.file.size / 1024 / 1024).toFixed(2) + " MB" : req.body.FileSize,
        };

        const result = await createDocument(documentData);
        if (result.error) return res.status(400).send(result);
        res.send(result);
    } catch (error) {
        res.status(500).send({ error: true, message: error.message });
    }
});

// PUT update a document by ID
DocumentRouter.put("/id/:id", async (req, res) => {
    const result = await updateDocument(req.params.id, req.body);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

// DELETE a document by ID
DocumentRouter.delete("/id/:id", async (req, res) => {
    const result = await deleteDocument(req.params.id);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

export default DocumentRouter;
