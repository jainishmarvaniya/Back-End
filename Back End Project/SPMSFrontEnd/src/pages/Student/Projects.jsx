import { useState, useEffect } from "react";
import api from "../../api/axios";

const StudentProjects = () => {
  const [projects, setProjects] = useState([]);
  const [projectTypes, setProjectTypes] = useState([]);
  const [staffList, setStaffList] = useState([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    _id: null,
    ProjectTitle: "",
    ProjectTypeID: "",
    GuideStaffID: "",
    ProjectGroupName: "",
    Approve: false,
    nextMeeting: "",
  });

  const [isEdit, setIsEdit] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Fix for "Session expired" mystery: recover userId from token if missing
      if (!localStorage.getItem('userId')) {
        const token = localStorage.getItem('token');
        if (token && token.split('.').length === 3) {
          try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            if (payload._id) {
              localStorage.setItem('userId', payload._id);
            }
          } catch (e) {
            console.error("Failed to decode token", e);
          }
        }
      }

      const [projRes, typeRes, staffRes] = await Promise.all([
        api.get('/projectgroup'),
        api.get('/projectType'),
        api.get('/staff')
      ]);
      setProjects(projRes.data?.data || projRes.data || []);
      setProjectTypes(typeRes.data?.data || typeRes.data || []);
      setStaffList(staffRes.data?.data || staffRes.data || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm({ ...form, [e.target.name]: value });
  };

  const handleAdd = () => {
    setIsEdit(false);
    setForm({
      _id: null,
      ProjectTitle: "",
      ProjectTypeID: "",
      GuideStaffID: "",
      ProjectGroupName: "",
      Approve: false,
      nextMeeting: "",
    });
  };

  const handleEdit = (project) => {
    setIsEdit(true);
    setForm({
      _id: project._id,
      ProjectTitle: project.ProjectTitle,
      ProjectTypeID: project.ProjectTypeID?._id || project.ProjectTypeID || "",
      GuideStaffID: project.GuideStaffID || "",
      GuideStaffName: project.GuideStaffName,
      ProjectGroupName: project.ProjectGroupName,
      Approve: project.Approve || false,
      nextMeeting: project.nextMeeting || "",
    });
  };

  const handleSave = async () => {
    try {
      const studentId = localStorage.getItem('userId');
      if (!studentId) {
        alert("Session expired. Please login again.");
        window.location.href = '/login';
        return;
      }

      const payload = {
        ProjectTitle: form.ProjectTitle,
        ProjectTypeID: form.ProjectTypeID,
        GuideStaffName: staffList.find(s => s._id === form.GuideStaffID)?.StaffName || "",
        ProjectGroupName: form.ProjectGroupName,
        Approve: form.Approve,
      };

      let projectResponse;
      if (isEdit) {
        projectResponse = await api.put(`/projectgroup/id/${form._id}`, payload);
      } else {
        projectResponse = await api.post('/projectgroup', payload);
        
        // On new project creation, link current student as group member
        const newProjectId = projectResponse.data?.data?._id || projectResponse.data?._id;
        if (newProjectId) {
          await api.post('/projectgroupmember', {
            ProjectGroupID: newProjectId,
            StudentID: studentId,
            IsGroupLeader: 1, // Assume the creator is the leader
          });
        }
      }

      fetchData();
      const modalElement = document.getElementById("studentProjectModal");
      if (modalElement && window.bootstrap) {
        const modal = window.bootstrap.Modal.getInstance(modalElement) || new window.bootstrap.Modal(modalElement);
        if (modal) modal.hide();
      }
    } catch (error) {
      console.error("Error saving project:", error);
      const msg = error.response?.data?.message || "Error saving project.";
      alert(msg);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to remove this project?")) {
      try {
        await api.delete(`/projectgroup/id/${id}`);
        fetchData();
      } catch (error) {
        console.error("Error deleting project:", error);
      }
    }
  };

  const getStatusBadge = (isApproved) => {
    if (isApproved) {
      return <span className="badge bg-success">Approved</span>;
    }
    return <span className="badge bg-warning text-dark">Pending / Ongoing</span>;
  };

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-semibold">My Projects</h4>
      </div>

      <div className="card shadow-sm border-0">
        <div className="card-body p-0">
          <table className="table table-hover mb-0">
            <thead className="table-light align-middle">
              <tr>
                <th>#</th>
                <th>Title</th>
                <th>Type</th>
                <th>Guide</th>
                <th>Group</th>
                <th>Status</th>
                <th>Next Meeting</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="8" className="text-center py-5">Loading...</td>
                </tr>
              ) : projects.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center text-muted py-5">
                    <i className="bi bi-inbox fs-1 d-block mb-2"></i>
                    No projects assigned
                  </td>
                </tr>
              ) : (
                projects.map((p, index) => {
                  const typeIdStr = String(p.ProjectTypeID?._id || p.ProjectTypeID || "");
                  const projectTypeName = projectTypes.find(t => String(t._id) === typeIdStr)?.ProjectTypeName || p.ProjectTypeID?.ProjectTypeName || 'Unknown';
                    
                  const guideIdStr = String(p.GuideStaffID?._id || p.GuideStaffID || "");
                  const guideName = p.GuideStaffName || staffList.find(s => String(s._id) === guideIdStr || String(s.StaffID) === guideIdStr)?.StaffName || p.GuideStaffID?.StaffName || 'Unknown';

                  return (
                    <tr key={p._id}>
                      <td>{index + 1}</td>
                      <td>{p.ProjectTitle}</td>
                      <td>{projectTypeName}</td>
                      <td>{guideName}</td>
                      <td>{p.ProjectGroupName}</td>
                      <td>{getStatusBadge(p.Approve)}</td>
                      <td>{p.nextMeeting || "—"}</td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ===== PROJECT MODAL ===== */}
      <div
        className="modal fade"
        id="studentProjectModal"
        tabIndex="-1"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title fw-semibold">
                {isEdit ? "Edit Project" : "Add Project"}
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Project Title</label>
                  <input
                    type="text"
                    className="form-control bg-white text-dark"
                    name="ProjectTitle"
                    value={form.ProjectTitle || ""}
                    onChange={handleChange}
                    placeholder="e.g. AI Chatbot System"
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Project Type</label>
                  <select
                    className="form-select bg-white text-dark"
                    name="ProjectTypeID"
                    value={form.ProjectTypeID || ""}
                    onChange={handleChange}
                  >
                    <option value="">Select a type...</option>
                    {projectTypes.map((type) => (
                      <option key={type._id} value={type._id}>
                        {type.ProjectTypeName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Guide</label>
                  <select
                    className="form-select bg-white text-dark"
                    name="GuideStaffID"
                    value={form.GuideStaffID || ""}
                    onChange={handleChange}
                  >
                    <option value="">Select a guide...</option>
                    {staffList.map((s) => (
                      <option key={s._id} value={s._id}>
                        {s.StaffName}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Group</label>
                  <input
                    type="text"
                    className="form-control bg-white text-dark"
                    name="ProjectGroupName"
                    value={form.ProjectGroupName || ""}
                    onChange={handleChange}
                    placeholder="e.g. Group A"
                  />
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <div className="form-check mt-4">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      name="Approve"
                      id="ApproveCheck"
                      checked={form.Approve}
                      onChange={handleChange}
                    />
                    <label className="form-check-label" htmlFor="ApproveCheck">
                      Approve Project
                    </label>
                  </div>
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Next Meeting</label>
                  <input
                    type="date"
                    className="form-control bg-white text-dark"
                    name="nextMeeting"
                    value={form.nextMeeting}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-danger"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-success"

                onClick={handleSave}

              >
                {isEdit ? "Update Project" : "Save Project"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProjects;
