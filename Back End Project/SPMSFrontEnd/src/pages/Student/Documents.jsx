import { useState, useEffect } from "react";
import api from "../../api/axios";

const StudentDocuments = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      setLoading(true);
      const studentId = localStorage.getItem('userId');
      if (!studentId) return;

      const res = await api.get(`/document?studentId=${studentId}`);
      setDocuments(res.data?.data || res.data || []);
    } catch (error) {
      console.error("Error fetching documents:", error);
    } finally {
      setLoading(false);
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
        <h4 className="fw-semibold">My Documents</h4>
      </div>

      <div className="card shadow-sm border-0 glass-panel">
        <div className="card-body p-0">
          <table className="table table-hover mb-0">
            <thead className="table-light align-middle border-light border-opacity-10">
              <tr>
                <th>#</th>
                <th>Document Name</th>
                <th>Type</th>
                <th>Size</th>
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
                  <td><span className="badge bg-light text-dark border">{d.DocumentType}</span></td>
                  <td>{d.FileSize || "—"}</td>
                  <td>{d.Created ? new Date(d.Created).toLocaleDateString() : "—"}</td>
                  <td>{getStatusBadge(d.Status)}</td>
                  <td className="text-end">
                    <button
                      className="btn btn-sm btn-outline-primary rounded-3 px-3"
                      disabled={!d.FilePath}
                      onClick={() => handleDownload(d)}
                    >
                      <i className="bi bi-download me-1"></i>
                      Download
                    </button>
                  </td>
                </tr>
              ))}

              {!loading && documents.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center text-muted py-5">
                    <i className="bi bi-inbox fs-1 d-block mb-2 op-25"></i>
                    No documents assigned to you yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StudentDocuments;
