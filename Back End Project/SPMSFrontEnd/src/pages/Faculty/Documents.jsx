import { useState, useEffect } from "react";
import api from "../../api/axios";

const FacultyDocuments = () => {
  const [documents, setDocuments] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const [form, setForm] = useState({
    _id: null,
    DocumentName: "",
    DocumentType: "PDF",
    Status: "Submitted",
    Description: "",
    StudentID: "",
  });

  const [isEdit, setIsEdit] = useState(false);

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      setLoading(true);
      const [docRes, stuRes] = await Promise.all([
        api.get("/document"),
        api.get("/student")
      ]);
      setDocuments(docRes.data?.data || docRes.data || []);
      setStudents(stuRes.data?.data || stuRes.data || []);
    } catch (error) {
      console.error("Error fetching documents:", error);
    } finally {
      setLoading(false);
    }
  };


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleAdd = () => {
    setIsEdit(false);
    setSelectedFile(null);
    setForm({
      _id: null,
      DocumentName: "",
      DocumentType: "PDF",
      Status: "Submitted",
      Description: "",
      StudentID: "",
    });
  };

  const handleEdit = (doc) => {
    setIsEdit(true);
    setSelectedFile(null);
    setForm({
      _id: doc._id,
      DocumentName: doc.DocumentName,
      DocumentType: doc.DocumentType,
      Status: doc.Status,
      Description: doc.Description,
      StudentID: doc.StudentID?._id || doc.StudentID,
    });
  };

  const handleSave = async () => {
    try {

      const formData = new FormData();
      formData.append("DocumentName", form.DocumentName);
      formData.append("DocumentType", form.DocumentType);
      formData.append("Status", form.Status);
      formData.append("Description", form.Description);
      
      // If we have a StudentID in form (from edit), keep it
      if (form.StudentID) {
        formData.append("StudentID", form.StudentID);
      }
      
      if (selectedFile) {
        formData.append("file", selectedFile);
      } else if (!isEdit) {
        alert("Please select a file to upload.");
        return;
      }

      if (isEdit) {
        // For updates, the backend might expect a regular object if no file is changed
        if (selectedFile) {
            await api.put(`/document/id/${form._id}`, formData);
        } else {
            await api.put(`/document/id/${form._id}`, form); 
        }
      } else {
        await api.post('/document', formData);
      }

      fetchDocuments();
      const modalElement = document.getElementById("documentModal");
      if (modalElement && window.bootstrap) {
        const modal = window.bootstrap.Modal.getInstance(modalElement) || new window.bootstrap.Modal(modalElement);
        if (modal) modal.hide();
      }
    } catch (error) {
      console.error("Error saving document:", error);
      const msg = error.response?.data?.message || "Error saving document.";
      alert(msg);
    }
  };

  const handleDownload = async (doc) => {
    try {
      if (!doc.FilePath) {
        alert("No physical file associated with this record.");
        return;
      }
      const token = localStorage.getItem('token');
      const downloadUrl = `${api.defaults.baseURL}/document/download/id/${doc._id}?token=${token}`;
      window.open(downloadUrl, '_blank');
    } catch (error) {
      console.error("Error downloading file:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this document?")) {
      try {
        await api.delete(`/document/id/${id}`);
        fetchDocuments();
      } catch (error) {
        console.error("Error deleting document:", error);
      }
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      Submitted: "bg-primary",
      Approved: "bg-success",
      Draft: "bg-secondary",
      Rejected: "bg-danger",
    };

    return (
      <span className={`badge ${styles[status] || "bg-secondary"}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
            <h4 className="fw-semibold">Document Management</h4>
            <p className="text-muted small mb-0">Upload and manage project documents for students</p>
        </div>
        <button
          className="btn btn-primary shadow-glow hover-scale"
          data-bs-toggle="modal"
          data-bs-target="#documentModal"
          onClick={handleAdd}
        >
          <i className="bi bi-upload me-1"></i>
          Upload Document
        </button>
      </div>

      <div className="card shadow-sm border-0 glass-panel">
        <div className="card-body p-0">
          <table className="table table-hover mb-0">
            <thead className="table-light align-middle border-light border-opacity-10">
              <tr>
                <th>#</th>
                <th>Document Name</th>
                <th>Student</th>
                <th>Type</th>
                <th>Uploaded On</th>
                <th>Status</th>
                <th className="text-end pe-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                   <td colSpan="7" className="text-center py-5">
                       <div className="spinner-border text-primary spinner-border-sm me-2"></div>
                       Loading documents...
                   </td>
                </tr>
              ) : documents.map((d, index) => (
                <tr key={d._id} className="align-middle">
                  <td>{index + 1}</td>
                  <td>{d.DocumentName}</td>
                  <td>{d.StudentID?.StudentName || "Unassigned"}</td>
                  <td><span className="badge bg-light text-dark border">{d.DocumentType}</span></td>
                  <td>{d.Created ? new Date(d.Created).toLocaleDateString() : "—"}</td>
                  <td>{getStatusBadge(d.Status)}</td>
                  <td className="text-end">
                    <button
                      className="btn btn-sm btn-light me-2 rounded-3"
                      disabled={!d.FilePath}
                      onClick={() => handleDownload(d)}
                      title="Download"
                    >
                      <i className="bi bi-download"></i>
                    </button>

                    <button
                      className="btn btn-sm btn-light me-2 rounded-3 text-primary"
                      data-bs-toggle="modal"
                      data-bs-target="#documentModal"
                      onClick={() => handleEdit(d)}
                      title="Edit"
                    >
                      <i className="bi bi-pencil"></i>
                    </button>

                    <button
                      className="btn btn-sm btn-light rounded-3 text-danger"
                      onClick={() => handleDelete(d._id)}
                      title="Delete"
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}

              {!loading && documents.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center text-muted py-5">
                    <i className="bi bi-inbox fs-1 d-block mb-2 op-25"></i>
                    No documents uploaded yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ===== DOCUMENT MODAL ===== */}
      <div
        className="modal fade"
        id="documentModal"
        tabIndex="-1"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-md modal-dialog-centered">
          <div className="modal-content glass-panel border-glass shadow-lg">
            <div className="modal-header border-light border-opacity-10">
              <h5 className="modal-title fw-bold">
                {isEdit ? "Edit Document Info" : "Upload New Document"}
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">

              <div className="mb-3">
                <label className="form-label small fw-bold text-muted uppercase">Document Display Name</label>
                <input
                  type="text"
                  className="form-control bg-white text-dark"
                  name="DocumentName"
                  value={form.DocumentName}
                  onChange={handleChange}
                   placeholder="e.g. Final Report"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label small fw-bold text-muted uppercase">Assign To Student</label>
                <select
                  className="form-select bg-white text-dark"
                  name="StudentID"
                  value={form.StudentID}
                  onChange={handleChange}
                >
                  <option value="">Select Student (Optional)</option>
                  {students.map((stu) => (
                    <option key={stu._id} value={stu._id}>
                      {stu.StudentName}
                    </option>
                  ))}
                </select>
              </div>

              {!isEdit && (
                <div className="mb-3">
                  <label className="form-label small fw-bold text-muted uppercase">Select File</label>
                  <input
                    type="file"
                    className="form-control bg-white text-dark"
                    onChange={handleFileChange}
                    required
                  />
                </div>
              )}

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label small fw-bold text-muted uppercase">Type</label>
                  <select
                    className="form-select bg-white text-dark"
                    name="DocumentType"
                    value={form.DocumentType}
                    onChange={handleChange}
                  >
                    <option value="PDF">PDF</option>
                    <option value="DOCX">DOCX</option>
                    <option value="PPTX">PPTX</option>
                    <option value="ZIP">ZIP</option>
                    <option value="IMG">Image</option>
                  </select>
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label small fw-bold text-muted uppercase">Status</label>
                  <select
                    className="form-select bg-white text-dark"
                    name="Status"
                    value={form.Status}
                    onChange={handleChange}
                  >
                    <option value="Submitted">Submitted</option>
                    <option value="Approved">Approved</option>
                    <option value="Draft">Draft</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
              </div>

              <div className="mb-0">
                <label className="form-label small fw-bold text-muted uppercase">Description</label>
                <textarea
                  className="form-control bg-white text-dark"
                  name="Description"
                  rows="3"
                  value={form.Description}
                  onChange={handleChange}
                  placeholder="Additional notes for the student..."
                ></textarea>
              </div>
            </div>

            <div className="modal-footer border-light border-opacity-10">
              <button
                type="button"
                className="btn btn-light"
                data-bs-dismiss="modal"
              >
                Close
              </button>
              <button
                type="button"
                className="btn btn-primary shadow-glow px-4"
                onClick={handleSave}
              >
                {isEdit ? "Update Document" : "Upload & Save"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacultyDocuments;
