import { useState, useEffect } from "react";
import api from "../../api/axios";

const AdminMeetings = () => {
  const [meetings, setMeetings] = useState([]);
  const [groups, setGroups] = useState([]);
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    _id: null,
    MeetingPurpose: "",
    date: "",
    time: "",
    GuideStaffID: "",
    ProjectGroupID: "",
    MeetingStatus: "Scheduled",
  });

  const [isEdit, setIsEdit] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [meetRes, groupRes, staffRes] = await Promise.all([
        api.get('/projectmeeting'),
        api.get('/projectgroup'),
        api.get('/staff')
      ]);
      setMeetings(meetRes.data?.data || meetRes.data || []);
      setGroups(groupRes.data?.data || groupRes.data || []);
      setStaff(staffRes.data?.data || staffRes.data || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = () => {
    setIsEdit(false);
    setForm({
      _id: null,
      MeetingPurpose: "",
      date: "",
      time: "",
      GuideStaffID: "",
      ProjectGroupID: "",
      MeetingStatus: "Scheduled",
    });
  };

  const handleEdit = (meeting) => {
    setIsEdit(true);
    // Parse ISO date
    let rawDate = meeting.MeetingDateTime ? new Date(meeting.MeetingDateTime) : new Date();
    const dateStr = rawDate.toISOString().split("T")[0];
    const timeStr = rawDate.toISOString().split("T")[1].slice(0, 5);
    
    setForm({
      _id: meeting._id,
      MeetingPurpose: meeting.MeetingPurpose,
      date: dateStr,
      time: timeStr,
      GuideStaffID: meeting.GuideStaffID?._id || meeting.GuideStaffID || "",
      ProjectGroupID: meeting.ProjectGroupID?._id || meeting.ProjectGroupID || "",
      MeetingStatus: meeting.MeetingStatus || "Scheduled",
    });
  };

  const handleSave = async () => {
    try {
      // Combine date and time
      const datetime = new Date(`${form.date}T${form.time}:00`).toISOString();
      const payload = {
        MeetingPurpose: form.MeetingPurpose,
        MeetingDateTime: datetime,
        GuideStaffID: form.GuideStaffID,
        ProjectGroupID: form.ProjectGroupID,
        MeetingStatus: form.MeetingStatus,
      };

      if (isEdit) {
        await api.put(`/projectmeeting/id/${form._id}`, payload);
      } else {
        await api.post('/projectmeeting', payload);
      }
      
      fetchData();
      const modalElement = document.getElementById("meetingModal");
      if (modalElement && window.bootstrap) {
        const modal = window.bootstrap.Modal.getInstance(modalElement) || new window.bootstrap.Modal(modalElement);
        if (modal) modal.hide();
      }
    } catch (error) {
      console.error("Error saving meeting:", error);
      alert("Error saving meeting. Check console.");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this meeting?")) {
      try {
        await api.delete(`/projectmeeting/id/${id}`);
        fetchData();
      } catch (error) {
        console.error("Error deleting meeting:", error);
      }
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      Scheduled: "bg-primary",
      Completed: "bg-success",
      Cancelled: "bg-danger",
      Pending: "bg-warning text-dark",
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
        <h4 className="fw-semibold">Meeting Management</h4>
        <button
          className="btn btn-primary"
          data-bs-toggle="modal"
          data-bs-target="#meetingModal"
          onClick={handleAdd}
        >
          <i className="bi bi-plus-lg me-1"></i>
          Schedule Meeting
        </button>
      </div>

      <div className="card shadow-sm border-0">
        <div className="card-body p-0">
          <table className="table table-hover mb-0">
            <thead className="table-light align-middle">
              <tr>
                <th>#</th>
                <th>Title</th>
                <th>Date</th>
                <th>Time</th>
                <th>Faculty</th>
                <th>Group</th>
                <th>Status</th>
                <th className="text-end pe-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="8" className="text-center py-5">Loading...</td>
                </tr>
              ) : meetings.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center text-muted py-5">
                    <i className="bi bi-inbox fs-1 d-block mb-2"></i>
                    No meetings scheduled
                  </td>
                </tr>
              ) : (
                meetings.map((m, index) => {
                  const rawDate = m.MeetingDateTime ? new Date(m.MeetingDateTime) : null;
                  const dateStr = rawDate ? rawDate.toLocaleDateString() : '';
                  const timeStr = rawDate ? rawDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';
                  const groupName = groups.find(g => g._id === m.ProjectGroupID)?.ProjectGroupName || 'Unknown';
                  const facultyName = staff.find(s => s._id === m.GuideStaffID)?.StaffName || 'Unknown';

                  return (
                    <tr key={m._id}>
                      <td>{index + 1}</td>
                      <td>{m.MeetingPurpose}</td>
                      <td>{dateStr}</td>
                      <td>{timeStr}</td>
                      <td>{facultyName}</td>
                      <td>{groupName}</td>
                      console.log(groupName)
                      <td>{getStatusBadge(m.MeetingStatus)}</td>
                      <td className="text-end">
                        <button
                          className="btn btn-sm btn-outline-primary me-2 rounded-3"
                          data-bs-toggle="modal"
                          data-bs-target="#meetingModal"
                          onClick={() => handleEdit(m)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger rounded-3"
                          onClick={() => handleDelete(m._id)}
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

      {/* ===== MEETING MODAL ===== */}
      <div
        className="modal fade"
        id="meetingModal"
        tabIndex="-1"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title fw-semibold">
                {isEdit ? "Edit Meeting" : "Schedule Meeting"}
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
                  <label className="form-label">Meeting Title</label>
                  <input
                    type="text"
                    className="form-control text-dark bg-transparent"
                    name="MeetingPurpose"
                    value={form.MeetingPurpose || ""}
                    onChange={handleChange}
                    placeholder="e.g. Project Review"
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label className="form-label">Date</label>
                  <input
                    type="date"
                    className="form-control text-dark bg-transparent"
                    name="date"
                    value={form.date || ""}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label className="form-label">Time</label>
                  <input
                    type="time"
                    className="form-control text-dark bg-transparent"
                    name="time"
                    value={form.time || ""}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Faculty</label>
                  <select
                    className="form-select text-dark bg-transparent"
                    name="GuideStaffID"
                    value={form.GuideStaffID || ""}
                    onChange={handleChange}
                  >
                    <option value="">Select a faculty...</option>
                    {staff.map((s) => (
                      <option key={s._id} value={s._id}>
                        {s.StaffName}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Group</label>
                  <select
                    className="form-select text-dark bg-transparent"
                    name="ProjectGroupID"
                    value={form.ProjectGroupID || ""}
                    onChange={handleChange}
                  >
                    <option value="">Select a group...</option>
                    {groups.map((g) => (
                      <option key={g._id} value={g._id}>
                        {g.ProjectGroupName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Status</label>
                <select
                  className="form-select text-dark bg-transparent"
                  name="MeetingStatus"
                  value={form.MeetingStatus || "Scheduled"}
                  onChange={handleChange}
                >
                  <option value="Scheduled">Scheduled</option>
                  <option value="Pending">Pending</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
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
                {isEdit ? "Update Meeting" : "Save Meeting"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminMeetings;
