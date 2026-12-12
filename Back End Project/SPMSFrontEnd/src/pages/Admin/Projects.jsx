import { useState, useEffect } from "react";
import api from "../../api/axios";

const AdminProjects = () => {
  const [projects, setProjects] = useState([]);
  const [projectTypes, setProjectTypes] = useState([]);
  const [staff, setStaff] = useState([]);
  const [groupMembers, setGroupMembers] = useState([]);
  const [students, setStudents] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [newMember, setNewMember] = useState({ StudentID: "", IsGroupLeader: 0 });
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    _id: null,
    ProjectTitle: "",
    ProjectTypeID: "",
    GuideStaffName: "",
    ProjectGroupName: "",
    Approve: false,
  });

  const [isEdit, setIsEdit] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [projRes, typeRes, staffRes, memRes, stuRes] = await Promise.all([
        api.get('/projectgroup'),
        api.get('/projectType'),
        api.get('/staff'),
        api.get('/projectgroupmember'),
        api.get('/student')
      ]);
      setProjects(projRes.data?.data || projRes.data || []);
      setProjectTypes(typeRes.data?.data || typeRes.data || []);
      setStaff(staffRes.data?.data || staffRes.data || []);
      setGroupMembers(memRes.data?.data || memRes.data || []);
      setStudents(stuRes.data?.data || stuRes.data || []);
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
      GuideStaffName: "",
      ProjectGroupName: "",
      Approve: false,
    });
  };

  const handleEdit = (project) => {
    setIsEdit(true);
    setForm({
      ...project,
      ProjectTypeID: project.ProjectTypeID?._id || project.ProjectTypeID,
    });
  };

  const handleSave = async () => {
    try {
      const payload = {
        ProjectTitle: form.ProjectTitle,
        ProjectTypeID: form.ProjectTypeID,
        GuideStaffName: form.GuideStaffName,
        ProjectGroupName: form.ProjectGroupName,
        Approve: form.Approve,
      };

      if (isEdit) {
        await api.put(`/projectgroup/id/${form._id}`, payload);
      } else {
        await api.post('/projectgroup', payload);
      }
      
      fetchData();
      const modalElement = document.getElementById("projectModal");
      if (modalElement && window.bootstrap) {
        const modal = window.bootstrap.Modal.getInstance(modalElement) || new window.bootstrap.Modal(modalElement);
        if (modal) modal.hide();
      }
    } catch (error) {
      console.error("Error saving project:", error);
      alert("Error saving project. Check console.");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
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
    return <span className="badge bg-warning text-dark">Pending</span>;
  };

  const handleDetails = (project) => {
    setSelectedProject(project);
    const modalElement = document.getElementById("projectDetailsModal");
    if (modalElement && window.bootstrap) {
      const modal = new window.bootstrap.Modal(modalElement);
      modal.show();
    }
  };

  const getStudentInfo = (studentId) => {
    const sId = studentId?._id || studentId;
    return students.find(s => s._id === sId || s.StudentID === sId);
  };

  const getCurrentMembers = (projectId) => {
    return groupMembers.filter(m => {
      const pId = m.ProjectGroupID?._id || m.ProjectGroupID;
      return pId === projectId;
    });
  };

  const handleAssignStudent = async () => {
    try {
      if (!newMember.StudentID) return alert("Select a student");
      
      await api.post('/projectgroupmember', {
        ProjectGroupID: selectedProject._id,
        StudentID: newMember.StudentID,
        IsGroupLeader: Number(newMember.IsGroupLeader)
      });

      setNewMember({ StudentID: "", IsGroupLeader: 0 });
      fetchData(); // Refresh members list
    } catch (error) {
      console.error("Error assigning student:", error);
      alert("Error assigning student.");
    }
  };

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-semibold">All Projects</h4>
        <button
          className="btn btn-primary"
          data-bs-toggle="modal"
          data-bs-target="#projectModal"
          onClick={handleAdd}
        >
          <i className="bi bi-plus-lg me-1"></i>
          New Project
        </button>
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
                <th className="text-end pe-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="text-center py-5">Loading...</td>
                </tr>
              ) : projects.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center text-muted py-5">
                    <i className="bi bi-inbox fs-1 d-block mb-2"></i>
                    No projects found
                  </td>
                </tr>
              ) : (
                projects.map((p, index) => {
                  const projectTypeName = projectTypes.find(t => t._id === p.ProjectTypeID)?.ProjectTypeName || 'Unknown';
                  return (
                    <tr key={p._id}>
                      <td>{index + 1}</td>
                      <td>{p.ProjectTitle}</td>
                      <td>{projectTypeName}</td>
                      <td>{p.GuideStaffName}</td>
                      <td>{p.ProjectGroupName}</td>
                      <td>{getStatusBadge(p.Approve)}</td>
                      <td className="text-end">
                        <button
                          className="btn btn-sm btn-outline-info me-2 rounded-3"
                          onClick={() => handleDetails(p)}
                        >
                          Details
                        </button>
                        <button
                          className="btn btn-sm btn-outline-primary me-2 rounded-3"
                          data-bs-toggle="modal"
                          data-bs-target="#projectModal"
                          onClick={() => handleEdit(p)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger rounded-3"
                          onClick={() => handleDelete(p._id)}
                        >
                          Delete
                        </button>
                      </td>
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
        id="projectModal"
        tabIndex="-1"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title fw-semibold">
                {isEdit ? "Edit Project" : "Add New Project"}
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
                    className="form-control text-dark bg-transparent"
                    name="ProjectTitle"
                    value={form.ProjectTitle || ""}
                    onChange={handleChange}
                    placeholder="e.g. AI Chatbot System"
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Project Type</label>
                  <select
                    className="form-select text-dark bg-transparent"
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
                  <label className="form-label">Guide / Supervisor</label>
                  <select
                    className="form-select text-dark bg-transparent"
                    name="GuideStaffName"
                    value={form.GuideStaffName || ""}
                    onChange={handleChange}
                  >
                    <option value="">Select a guide...</option>
                    {staff.map((s) => (
                      <option key={s._id} value={s.StaffName}>
                        {s.StaffName}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Group</label>
                  <input
                    type="text"
                    className="form-control text-dark bg-transparent"
                    name="ProjectGroupName"
                    value={form.ProjectGroupName || ""}
                    onChange={handleChange}
                    placeholder="e.g. Group A"
                  />
                </div>
              </div>

              <div className="mb-3 form-check">
                <input
                  type="checkbox"
                  className="form-check-input"
                  id="approveCheck"
                  name="Approve"
                  checked={form.Approve}
                  onChange={handleChange}
                />
                <label className="form-check-label" htmlFor="approveCheck">
                  Is Approved?
                </label>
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
                data-bs-dismiss="modal"
                onClick={handleSave}
              >
                {isEdit ? "Update Project" : "Save Project"}
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* ===== PROJECT DETAILS MODAL ===== */}
      <div
        className="modal fade"
        id="projectDetailsModal"
        tabIndex="-1"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title fw-semibold">Project Details</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>
            <div className="modal-body">
              {selectedProject && (
                <>
                  <div className="row mb-4">
                    <div className="col-md-6">
                      <p className="mb-1 text-muted small text-uppercase fw-bold">Project Title</p>
                      <p className="fw-medium">{selectedProject.ProjectTitle}</p>
                    </div>
                    <div className="col-md-6">
                      <p className="mb-1 text-muted small text-uppercase fw-bold">Status</p>
                      <p>{getStatusBadge(selectedProject.Approve)}</p>
                    </div>
                  </div>
                  <div className="row mb-4">
                    <div className="col-md-4">
                      <p className="mb-1 text-muted small text-uppercase fw-bold">Group Name</p>
                      <p className="fw-medium">{selectedProject.ProjectGroupName}</p>
                    </div>
                    <div className="col-md-4">
                      <p className="mb-1 text-muted small text-uppercase fw-bold">Type</p>
                      <p>{projectTypes.find(t => t._id === (selectedProject.ProjectTypeID?._id || selectedProject.ProjectTypeID))?.ProjectTypeName || "N/A"}</p>
                    </div>
                    <div className="col-md-4">
                      <p className="mb-1 text-muted small text-uppercase fw-bold">Guide</p>
                      <p>{selectedProject.GuideStaffName}</p>
                    </div>
                  </div>

                  <h6 className="fw-bold mb-3 border-bottom pb-2">Group Members</h6>
                  <div className="table-responsive">
                    <table className="table table-sm table-bordered">
                      <thead className="table-light">
                        <tr>
                          <th>Student Name</th>
                          <th>CGPA</th>
                          <th>Role</th>
                        </tr>
                      </thead>
                      <tbody>
                        {getCurrentMembers(selectedProject._id).length > 0 ? (
                          getCurrentMembers(selectedProject._id).map(m => {
                            const student = getStudentInfo(m.StudentID);
                            return (
                              <tr key={m._id}>
                                <td>{student?.StudentName || "Unknown"}</td>
                                <td>{m.StudentCGPA || "—"}</td>
                                <td>{m.IsGroupLeader === 1 ? <span className="text-primary fw-bold">Leader</span> : "Member"}</td>
                              </tr>
                            );
                          })
                        ) : (
                          <tr>
                            <td colSpan="3" className="text-center text-muted py-3">No members assigned yet</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>

                  <div className="mt-4 p-3 bg-light rounded-3">
                    <h6 className="fw-bold mb-3">Assign New Member</h6>
                    <div className="row g-2 align-items-end">
                      <div className="col-md-6">
                        <label className="form-label small text-muted">Select Student</label>
                        <select 
                          className="form-select text-dark"
                          value={newMember.StudentID}
                          onChange={(e) => setNewMember({...newMember, StudentID: e.target.value})}
                        >
                          <option value="">Choose Student...</option>
                          {students.filter(s => !getCurrentMembers(selectedProject._id).some(m => (m.StudentID?._id || m.StudentID) === s._id)).map(s => (
                            <option key={s._id} value={s._id}>{s.StudentName} ({s.EnrollmentNo})</option>
                          ))}
                        </select>
                      </div>
                      <div className="col-md-3">
                        <div className="form-check mb-2">
                          <input 
                            className="form-check-input" 
                            type="checkbox" 
                            id="leaderCheck"
                            checked={newMember.IsGroupLeader === 1}
                            onChange={(e) => setNewMember({...newMember, IsGroupLeader: e.target.checked ? 1 : 0})}
                          />
                          <label className="form-check-label small" htmlFor="leaderCheck">
                            Group Leader
                          </label>
                        </div>
                      </div>
                      <div className="col-md-3 text-end">
                        <button className="btn btn-primary w-100" onClick={handleAssignStudent}>
                          Assign
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminProjects;
