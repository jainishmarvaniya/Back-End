import { useState, useEffect } from "react";
import api from "../../api/axios";

const StudentMeetings = () => {
  const [meetings, setMeetings] = useState([]);
  const [groups, setGroups] = useState([]);
  const [staffList, setStaffList] = useState([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    _id: null,
    MeetingPurpose: "",
    date: "",
    time: "",
    GuideStaffID: "",
    ProjectGroupID: "",
    MeetingLocation: "Online",
    MeetingStatus: "Scheduled",
  });

  const [isEdit, setIsEdit] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // એકસાથે બધો ડેટા ફેચ કરવો
      const [meetRes, groupRes, staffRes] = await Promise.all([
        api.get('/projectmeeting'),
        api.get('/projectgroup'),
        api.get('/staff')
      ]);

      setMeetings(meetRes.data?.data || meetRes.data || []);
      setGroups(groupRes.data?.data || groupRes.data || []);
      setStaffList(staffRes.data?.data || staffRes.data || []);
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
      MeetingLocation: "Online",
      MeetingStatus: "Scheduled",
    });
  };

  const handleSave = async () => {
    try {
      if (!form.date || !form.time || !form.ProjectGroupID || !form.GuideStaffID) {
        alert("Please fill all required fields: Date, Time, Group, and Faculty.");
        return;
      }

      const datetime = new Date(`${form.date}T${form.time}:00`).toISOString();
      const payload = {
        MeetingPurpose: form.MeetingPurpose,
        MeetingDateTime: datetime,
        GuideStaffID: form.GuideStaffID,
        ProjectGroupID: form.ProjectGroupID,
        MeetingLocation: form.MeetingLocation,
        MeetingStatus: form.MeetingStatus,
      };

      if (isEdit) {
        await api.put(`/projectmeeting/id/${form._id}`, payload);
      } else {
        await api.post('/projectmeeting', payload);
      }

      fetchData();
      // Close Modal logic
      const modalElement = document.getElementById("studentMeetingModal");
      if (window.bootstrap && modalElement) {
        const modal = window.bootstrap.Modal.getInstance(modalElement);
        if (modal) modal.hide();
      }
    } catch (error) {
      console.error("Error saving meeting:", error);
      alert(error.response?.data?.message || "Error saving meeting.");
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      Scheduled: "bg-primary",
      Completed: "bg-success",
      Cancelled: "bg-danger",
      Postponed: "bg-warning text-dark",
      "Not Completed": "bg-secondary"
    };
    return <span className={`badge ${styles[status] || "bg-secondary"}`}>{status}</span>;
  };

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-semibold">My Meetings</h4>
      </div>

      <div className="card shadow-sm border-0">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead className="table-light align-middle">
                <tr>
                  <th>#</th>
                  <th>Title</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Faculty</th>
                  <th>Mode</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="7" className="text-center py-5">Loading...</td></tr>
                ) : meetings.length === 0 ? (
                  <tr><td colSpan="7" className="text-center py-5">No meetings scheduled</td></tr>
                ) : (
                  meetings.map((m, index) => {
                    const rawDate = m.MeetingDateTime ? new Date(m.MeetingDateTime) : null;
                    const dateStr = rawDate ? rawDate.toLocaleDateString() : 'N/A';
                    const timeStr = rawDate ? rawDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'N/A';
                    
                    // --- FACULTY NAME LOGIC ---
                    const guideId = m.GuideStaffID?._id || m.GuideStaffID;
                    const staff = staffList.find(s => String(s._id) === String(guideId));
                    const facultyDisplay = staff?.StaffName || m.GuideStaffID?.StaffName || m.StaffName || "Not Assigned";

                    return (
                      <tr key={m._id || index}>
                        <td>{index + 1}</td>
                        <td className="fw-medium">{m.MeetingPurpose}</td>
                        <td>{dateStr}</td>
                        <td>{timeStr}</td>
                        <td>{facultyDisplay}</td>
                        <td>{m.MeetingLocation || "Online"}</td>
                        <td>{getStatusBadge(m.MeetingStatus)}</td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal - Request/Edit Meeting */}
      <div className="modal fade" id="studentMeetingModal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">{isEdit ? "Edit Meeting" : "New Meeting Request"}</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              <div className="row g-3">
                <div className="col-md-12">
                  <label className="form-label">Meeting Title</label>
                  <input type="text" className="form-control" name="MeetingPurpose" value={form.MeetingPurpose} onChange={handleChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Faculty</label>
                  <select className="form-select" name="GuideStaffID" value={form.GuideStaffID} onChange={handleChange}>
                    <option value="">Select Faculty</option>
                    {staffList.map(s => <option key={s._id} value={s._id}>{s.StaffName}</option>)}
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="form-label">Group</label>
                  <select className="form-select" name="ProjectGroupID" value={form.ProjectGroupID} onChange={handleChange}>
                    <option value="">Select Group</option>
                    {groups.map(g => <option key={g._id} value={g._id}>{g.ProjectGroupName}</option>)}
                  </select>
                </div>
                <div className="col-md-4">
                  <label className="form-label">Date</label>
                  <input type="date" className="form-control" name="date" value={form.date} onChange={handleChange} />
                </div>
                <div className="col-md-4">
                  <label className="form-label">Time</label>
                  <input type="time" className="form-control" name="time" value={form.time} onChange={handleChange} />
                </div>
                <div className="col-md-4">
                  <label className="form-label">Mode</label>
                  <input type="text" className="form-control" name="MeetingLocation" value={form.MeetingLocation} onChange={handleChange} />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
              <button type="button" className="btn btn-primary" onClick={handleSave}>Submit Request</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentMeetings;