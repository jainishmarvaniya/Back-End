import { useState, useEffect } from "react";
import api from "../../api/axios";

const AdminGroups = () => {
  const [groups, setGroups] = useState([]);
  const [projectTypes, setProjectTypes] = useState([]);
  const [groupMembers, setGroupMembers] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [newMember, setNewMember] = useState({ StudentID: "", IsGroupLeader: 0, StudentCGPA: "" });
  const [addingMember, setAddingMember] = useState(false);

  // For create group modal
  const [groupForm, setGroupForm] = useState({ ProjectGroupName: "", GuideStaffName: "" });
  const [savingGroup, setSavingGroup] = useState(false);

  // For assign/edit project modal
  const [projectForm, setProjectForm] = useState({ ProjectTitle: "", ProjectTypeID: "" });
  const [savingProject, setSavingProject] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [groupRes, typeRes, memRes, stuRes] = await Promise.all([
        api.get('/projectgroup'),
        api.get('/projectType'),
        api.get('/projectgroupmember'),
        api.get('/student')
      ]);
      setGroups(groupRes.data?.data || groupRes.data || []);
      setProjectTypes(typeRes.data?.data || typeRes.data || []);
      setGroupMembers(memRes.data?.data || memRes.data || []);
      setStudents(stuRes.data?.data || stuRes.data || []);
    } catch (error) {
      console.error("Error fetching groups data:", error);
    } finally {
      setLoading(false);
    }
  };

  const getMemberCount = (groupId) =>
    groupMembers.filter(m => (m.ProjectGroupID?._id || m.ProjectGroupID) === groupId).length;

  const getStudentInfo = (studentId) => {
    const sId = studentId?._id || studentId;
    return students.find(s => s._id === sId || s.StudentID === sId);
  };

  const getCurrentMembers = (groupId) =>
    groupMembers.filter(m => (m.ProjectGroupID?._id || m.ProjectGroupID) === groupId);

  // ── Create Group ──────────────────────────────────────────────
  const openCreateGroupModal = () => {
    setGroupForm({ ProjectGroupName: "", GuideStaffName: "" });
    if (window.bootstrap) {
      const modal = window.bootstrap.Modal.getInstance(document.getElementById("adminCreateGroupModal"))
        || new window.bootstrap.Modal(document.getElementById("adminCreateGroupModal"));
      modal.show();
    }
  };

  const handleCreateGroup = async () => {
    if (!groupForm.ProjectGroupName.trim()) return alert("Please enter a Group Name.");
    try {
      setSavingGroup(true);
      await api.post('/projectgroup', {
        ProjectGroupName: groupForm.ProjectGroupName,
        GuideStaffName: groupForm.GuideStaffName || undefined,
        Approve: false
      });
      await fetchData();
      const modal = window.bootstrap.Modal.getInstance(document.getElementById("adminCreateGroupModal"));
      if (modal) modal.hide();
    } catch (error) {
      console.error("Error creating group:", error);
      alert("Error creating group.");
    } finally {
      setSavingGroup(false);
    }
  };

  const handleDeleteGroup = async (group) => {
    if (!window.confirm(`Delete group "${group.ProjectGroupName}"? This cannot be undone.`)) return;
    try {
      await api.delete(`/projectgroup/id/${group._id}`);
      await fetchData();
    } catch (error) {
      console.error("Error deleting group:", error);
      alert("Error deleting group.");
    }
  };

  // ── Assign / Remove Project ───────────────────────────────────
  const openAssignProjectModal = (group) => {
    setSelectedGroup(group);
    setProjectForm({
      ProjectTitle: group.ProjectTitle || "",
      ProjectTypeID: group.ProjectTypeID?._id || group.ProjectTypeID || ""
    });
    if (window.bootstrap) {
      const modal = window.bootstrap.Modal.getInstance(document.getElementById("adminAssignProjectModal"))
        || new window.bootstrap.Modal(document.getElementById("adminAssignProjectModal"));
      modal.show();
    }
  };

  const handleSaveProject = async () => {
    if (!projectForm.ProjectTitle.trim()) return alert("Please enter a Project Title.");
    try {
      setSavingProject(true);
      await api.put(`/projectgroup/id/${selectedGroup._id}`, {
        ProjectTitle: projectForm.ProjectTitle,
        ProjectTypeID: projectForm.ProjectTypeID || undefined,
        ProjectGroupName: selectedGroup.ProjectGroupName,
        GuideStaffName: selectedGroup.GuideStaffName,
        Approve: selectedGroup.Approve
      });
      await fetchData();
      const modal = window.bootstrap.Modal.getInstance(document.getElementById("adminAssignProjectModal"));
      if (modal) modal.hide();
    } catch (error) {
      console.error("Error assigning project:", error);
      alert("Error assigning project.");
    } finally {
      setSavingProject(false);
    }
  };

  const handleRemoveProject = async (group) => {
    if (!window.confirm(`Remove project "${group.ProjectTitle}" from group "${group.ProjectGroupName}"?`)) return;
    try {
      await api.put(`/projectgroup/id/${group._id}`, {
        ProjectTitle: "",
        ProjectTypeID: group.ProjectTypeID?._id || group.ProjectTypeID || undefined,
        ProjectGroupName: group.ProjectGroupName,
        GuideStaffName: group.GuideStaffName,
        Approve: group.Approve
      });
      await fetchData();
    } catch (error) {
      console.error("Error removing project:", error);
      alert("Error removing project assignment.");
    }
  };

  // ── Members ───────────────────────────────────────────────────
  const openMembersModal = (group) => {
    setSelectedGroup(group);
    setNewMember({ StudentID: "", IsGroupLeader: 0, StudentCGPA: "" });
    if (window.bootstrap) {
      const modal = window.bootstrap.Modal.getInstance(document.getElementById("adminGroupMembersModal"))
        || new window.bootstrap.Modal(document.getElementById("adminGroupMembersModal"));
      modal.show();
    }
  };

  const handleAddMember = async () => {
    if (!newMember.StudentID) return alert("Please select a student.");
    try {
      setAddingMember(true);
      await api.post('/projectgroupmember', {
        ProjectGroupID: selectedGroup._id,
        StudentID: newMember.StudentID,
        IsGroupLeader: Number(newMember.IsGroupLeader),
        StudentCGPA: newMember.StudentCGPA ? Number(newMember.StudentCGPA) : undefined
      });
      setNewMember({ StudentID: "", IsGroupLeader: 0, StudentCGPA: "" });
      await fetchData();
    } catch (error) {
      console.error("Error adding member:", error);
      alert("Error adding member.");
    } finally {
      setAddingMember(false);
    }
  };

  const handleRemoveMember = async (memberId) => {
    if (!window.confirm("Remove this student from the group?")) return;
    try {
      await api.delete(`/projectgroupmember/id/${memberId}`);
      await fetchData();
    } catch (error) {
      console.error("Error removing member:", error);
      alert("Error removing member.");
    }
  };

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-semibold">Project Groups</h4>
        <button className="btn btn-primary" onClick={openCreateGroupModal}>
          <i className="bi bi-plus-lg me-1"></i>Create New Group
        </button>
      </div>

      <div className="card shadow-sm border-0">
        <div className="card-body p-0">
          <table className="table table-hover mb-0">
            <thead className="table-light align-middle">
              <tr>
                <th>#</th>
                <th>Group Name</th>
                <th>Assigned Project</th>
                <th>Members</th>
                <th className="text-end pe-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="5" className="text-center py-5">Loading...</td></tr>
              ) : groups.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center text-muted py-5">
                    <i className="bi bi-people fs-1 d-block mb-2"></i>No groups found
                  </td>
                </tr>
              ) : (
                groups.map((g, index) => (
                  <tr key={g._id}>
                    <td>{index + 1}</td>
                    <td className="fw-medium">{g.ProjectGroupName}</td>
                    <td>
                      {g.ProjectTitle ? (
                        <span className="text-success fw-medium">{g.ProjectTitle}</span>
                      ) : (
                        <span className="text-muted fst-italic">No Project Assigned</span>
                      )}
                    </td>
                    <td>
                      <span className="badge bg-secondary rounded-pill">{getMemberCount(g._id)} Members</span>
                    </td>
                    <td className="text-end">
                      <button
                        className="btn btn-sm btn-outline-success me-1 rounded-3"
                        onClick={() => openAssignProjectModal(g)}
                        title="Assign / Change Project"
                      >
                        <i className="bi bi-kanban me-1"></i>
                        {g.ProjectTitle ? "Change Project" : "Assign Project"}
                      </button>
                      {g.ProjectTitle && (
                        <button
                          className="btn btn-sm btn-outline-warning me-1 rounded-3"
                          onClick={() => handleRemoveProject(g)}
                          title="Remove Project"
                        >
                          <i className="bi bi-x-circle me-1"></i>
                          Remove Project
                        </button>
                      )}
                      <button
                        className="btn btn-sm btn-outline-info me-1 rounded-3"
                        onClick={() => openMembersModal(g)}
                        title="Manage Members"
                      >
                        <i className="bi bi-people me-1"></i>
                        Members
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger rounded-3"
                        onClick={() => handleDeleteGroup(g)}
                        title="Delete Group"
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ===== CREATE GROUP MODAL ===== */}
      <div className="modal fade" id="adminCreateGroupModal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title fw-semibold"><i className="bi bi-plus-circle me-2"></i>Create New Group</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label fw-medium">Group Name <span className="text-danger">*</span></label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Group A"
                  value={groupForm.ProjectGroupName}
                  onChange={(e) => setGroupForm({ ...groupForm, ProjectGroupName: e.target.value })}
                />
              </div>
              <div className="mb-3">
                <label className="form-label fw-medium">Guide / Staff Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Dr. Shah"
                  value={groupForm.GuideStaffName}
                  onChange={(e) => setGroupForm({ ...groupForm, GuideStaffName: e.target.value })}
                />
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
              <button type="button" className="btn btn-primary" onClick={handleCreateGroup} disabled={savingGroup}>
                {savingGroup ? <span className="spinner-border spinner-border-sm me-1"></span> : <i className="bi bi-plus-lg me-1"></i>}
                Create Group
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ===== ASSIGN PROJECT MODAL ===== */}
      <div className="modal fade" id="adminAssignProjectModal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title fw-semibold"><i className="bi bi-kanban me-2"></i>Assign Project to Group</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              {selectedGroup && (
                <>
                  <div className="alert alert-light border mb-3">
                    <span className="text-muted small">Group: </span>
                    <strong>{selectedGroup.ProjectGroupName}</strong>
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-medium">Project Title <span className="text-danger">*</span></label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. AI Chatbot System"
                      value={projectForm.ProjectTitle}
                      onChange={(e) => setProjectForm({ ...projectForm, ProjectTitle: e.target.value })}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-medium">Project Type</label>
                    <select
                      className="form-select"
                      value={projectForm.ProjectTypeID}
                      onChange={(e) => setProjectForm({ ...projectForm, ProjectTypeID: e.target.value })}
                    >
                      <option value="">Select Project Type (Optional)...</option>
                      {projectTypes.map((type) => (
                        <option key={type._id} value={type._id}>{type.ProjectTypeName}</option>
                      ))}
                    </select>
                  </div>
                </>
              )}
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
              <button type="button" className="btn btn-success" onClick={handleSaveProject} disabled={savingProject}>
                {savingProject ? <span className="spinner-border spinner-border-sm me-1"></span> : <i className="bi bi-check-lg me-1"></i>}
                Save Assignment
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ===== MEMBERS MODAL ===== */}
      <div className="modal fade" id="adminGroupMembersModal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title fw-semibold">
                {selectedGroup?.ProjectGroupName} — Members
              </h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              {selectedGroup && (
                <>
                  {/* Info */}
                  <div className="row mb-3 p-3 bg-light rounded-3">
                    <div className="col-md-6">
                      <p className="mb-1 text-muted small text-uppercase fw-bold">Group</p>
                      <p className="fw-medium mb-0">{selectedGroup.ProjectGroupName}</p>
                    </div>
                    <div className="col-md-6">
                      <p className="mb-1 text-muted small text-uppercase fw-bold">Assigned Project</p>
                      <p className="fw-medium mb-0">
                        {selectedGroup.ProjectTitle || <span className="text-muted fst-italic">None</span>}
                      </p>
                    </div>
                  </div>

                  {/* Members Table */}
                  <h6 className="fw-bold mb-2 border-bottom pb-2">Current Members</h6>
                  <div className="table-responsive mb-4">
                    <table className="table table-sm table-bordered align-middle">
                      <thead className="table-light">
                        <tr>
                          <th>#</th>
                          <th>Student Name</th>
                          <th>Enrollment No</th>
                          <th>CGPA</th>
                          <th>Role</th>
                          <th className="text-end">Remove</th>
                        </tr>
                      </thead>
                      <tbody>
                        {getCurrentMembers(selectedGroup._id).length > 0 ? (
                          getCurrentMembers(selectedGroup._id).map((m, idx) => {
                            const student = getStudentInfo(m.StudentID);
                            return (
                              <tr key={m._id}>
                                <td>{idx + 1}</td>
                                <td>{student?.StudentName || "Unknown"}</td>
                                <td>{student?.EnrollmentNo || "—"}</td>
                                <td>{m.StudentCGPA || "—"}</td>
                                <td>
                                  {m.IsGroupLeader === 1
                                    ? <span className="badge bg-primary">Leader</span>
                                    : <span className="badge bg-light text-dark border">Member</span>
                                  }
                                </td>
                                <td className="text-end">
                                  <button
                                    className="btn btn-sm btn-outline-danger rounded-3"
                                    onClick={() => handleRemoveMember(m._id)}
                                  >
                                    <i className="bi bi-trash"></i>
                                  </button>
                                </td>
                              </tr>
                            );
                          })
                        ) : (
                          <tr>
                            <td colSpan="6" className="text-center text-muted py-3">No members added yet</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>

                  {/* Add Member */}
                  <div className="p-3 bg-light rounded-3 border">
                    <h6 className="fw-bold mb-3"><i className="bi bi-person-plus me-1"></i>Add Member</h6>
                    <div className="row g-2 align-items-end">
                      <div className="col-md-5">
                        <label className="form-label small text-muted mb-1">Select Student</label>
                        <select
                          className="form-select"
                          value={newMember.StudentID}
                          onChange={(e) => setNewMember({ ...newMember, StudentID: e.target.value })}
                        >
                          <option value="">Choose Student...</option>
                          {students
                            .filter(s => !getCurrentMembers(selectedGroup._id).some(m => (m.StudentID?._id || m.StudentID) === s._id))
                            .map(s => (
                              <option key={s._id} value={s._id}>
                                {s.StudentName} {s.EnrollmentNo ? `(${s.EnrollmentNo})` : ""}
                              </option>
                            ))
                          }
                        </select>
                      </div>
                      <div className="col-md-2">
                        <label className="form-label small text-muted mb-1">CGPA</label>
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          max="10"
                          className="form-control"
                          placeholder="8.5"
                          value={newMember.StudentCGPA}
                          onChange={(e) => setNewMember({ ...newMember, StudentCGPA: e.target.value })}
                        />
                      </div>
                      <div className="col-md-3">
                        <label className="form-label small text-muted mb-1">Role</label>
                        <select
                          className="form-select"
                          value={newMember.IsGroupLeader}
                          onChange={(e) => setNewMember({ ...newMember, IsGroupLeader: parseInt(e.target.value) })}
                        >
                          <option value={0}>Member</option>
                          <option value={1}>Group Leader</option>
                        </select>
                      </div>
                      <div className="col-md-2">
                        <button className="btn btn-primary w-100" onClick={handleAddMember} disabled={addingMember}>
                          {addingMember
                            ? <span className="spinner-border spinner-border-sm"></span>
                            : <><i className="bi bi-plus-lg me-1"></i>Add</>
                          }
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminGroups;
