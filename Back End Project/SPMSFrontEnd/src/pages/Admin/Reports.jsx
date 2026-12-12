import { useState, useEffect } from "react";
import api from "../../api/axios";

const AdminReports = () => {
  const [selectedRange, setSelectedRange] = useState("month");
  const [loading, setLoading] = useState(false);

  const [summary, setSummary] = useState({
    totalProjects: 0,
    ongoingProjects: 0,
    completedProjects: 0,
    meetingsScheduled: 0,
    pendingMeetings: 0,
  });

  const [projectStatusReport, setProjectStatusReport] = useState([]);
  const [meetingReport, setMeetingReport] = useState([]);

  useEffect(() => {
    fetchData();
  }, [selectedRange]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [projRes, meetRes, staffRes, typeRes] = await Promise.all([
        api.get('/projectgroup'),
        api.get('/projectmeeting'),
        api.get('/staff'),
        api.get('/projectType')
      ]);

      const projects = projRes.data?.data || projRes.data || [];
      const meetings = meetRes.data?.data || meetRes.data || [];
      const staffList = staffRes.data?.data || staffRes.data || [];
      const typesList = typeRes.data?.data || typeRes.data || [];

      // Compute Summary
      setSummary({
        totalProjects: projects.length,
        ongoingProjects: projects.filter(p => !p.Approve).length,
        completedProjects: projects.filter(p => p.Approve).length,
        meetingsScheduled: meetings.length,
        pendingMeetings: meetings.filter(m => m.MeetingStatus === 'Pending').length,
      });

      // Compute Projects by Type
      const typeCounts = {};
      projects.forEach(p => {
        const tId = p.ProjectTypeID;
        typeCounts[tId] = (typeCounts[tId] || 0) + 1;
      });
      const pst = Object.keys(typeCounts).map(tId => {
        const tName = typesList.find(t => t._id === tId)?.ProjectTypeName || 'Unknown';
        return { id: Math.random(), type: tName, count: typeCounts[tId] };
      });
      setProjectStatusReport(pst);

      // Compute Meetings by Faculty
      const facCounts = {};
      meetings.forEach(m => {
        const fId = m.GuideStaffID;
        facCounts[fId] = (facCounts[fId] || 0) + 1;
      });
      const mr = Object.keys(facCounts).map(fId => {
        const fName = staffList.find(s => s._id === fId)?.StaffName || 'Unknown';
        return { id: Math.random(), faculty: fName, meetings: facCounts[fId] };
      });
      setMeetingReport(mr);

    } catch (error) {
      console.error("Error fetching report data:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-semibold">Reports & Analytics</h4>

        <select
          className="form-select w-auto"
          value={selectedRange}
          onChange={(e) => setSelectedRange(e.target.value)}
        >
          <option value="week">Last 7 Days</option>
          <option value="month">Last 30 Days</option>
          <option value="semester">This Semester</option>
        </select>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <>
          <div className="row g-3 mb-4">
            <div className="col-md-3">
              <div className="card shadow-sm border-0">
                <div className="card-body">
                  <h6 className="text-muted">Total Projects</h6>
                  <h3 className="mb-0">{summary.totalProjects}</h3>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card shadow-sm border-0">
                <div className="card-body">
                  <h6 className="text-muted">Ongoing (Pending)</h6>
                  <h3 className="mb-0">{summary.ongoingProjects}</h3>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card shadow-sm border-0">
                <div className="card-body">
                  <h6 className="text-muted">Approved Projects</h6>
                  <h3 className="mb-0">{summary.completedProjects}</h3>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card shadow-sm border-0">
                <div className="card-body">
                  <h6 className="text-muted">Total Meetings</h6>
                  <h3 className="mb-0">{summary.meetingsScheduled}</h3>
                </div>
              </div>
            </div>
          </div>

          <div className="row g-3">
            {/* ===== PROJECT TYPE REPORT ===== */}
            <div className="col-md-6">
              <div className="card shadow-sm border-0">
                <div className="card-header fw-semibold">
                  Projects by Type
                </div>
                <div className="card-body p-0">
                  <table className="table table-hover mb-0">
                    <thead className="table-dark-header align-middle">
                      <tr>
                        <th>#</th>
                        <th>Project Type</th>
                        <th className="text-end pe-3">Count</th>
                      </tr>
                    </thead>
                    <tbody>
                      {projectStatusReport.map((r, i) => (
                        <tr key={r.id}>
                          <td>{i + 1}</td>
                          <td>{r.type}</td>
                          <td className="text-end pe-3">{r.count}</td>
                        </tr>
                      ))}
                      {projectStatusReport.length === 0 && (
                        <tr>
                          <td colSpan="3" className="text-center text-muted py-3">No data available</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* ===== MEETINGS BY FACULTY ===== */}
            <div className="col-md-6">
              <div className="card shadow-sm border-0">
                <div className="card-header fw-semibold">
                  Meetings by Faculty
                </div>
                <div className="card-body p-0">
                  <table className="table table-hover mb-0">
                    <thead className="table-dark-header align-middle">
                      <tr>
                        <th>#</th>
                        <th>Faculty</th>
                        <th className="text-end pe-3">Meetings</th>
                      </tr>
                    </thead>
                    <tbody>
                      {meetingReport.map((r, i) => (
                        <tr key={r.id}>
                          <td>{i + 1}</td>
                          <td>{r.faculty}</td>
                          <td className="text-end pe-3">{r.meetings}</td>
                        </tr>
                      ))}
                      {meetingReport.length === 0 && (
                        <tr>
                          <td colSpan="3" className="text-center text-muted py-3">No data available</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AdminReports;
