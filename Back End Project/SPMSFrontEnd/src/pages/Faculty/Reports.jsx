import { useState, useEffect } from "react";
import api from "../../api/axios";

const FacultyReports = () => {
  const [selectedRange, setSelectedRange] = useState("month");
  const [loading, setLoading] = useState(false);

  // Computed state
  const [summary, setSummary] = useState({
    assignedProjects: 0,
    ongoingProjects: 0,
    completedProjects: 0,
    meetingsThisMonth: 0,
  });

  const [projectProgress, setProjectProgress] = useState([]);
  const [meetingReport, setMeetingReport] = useState([]);

  useEffect(() => {
    fetchData();
  }, [selectedRange]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [projRes, meetRes] = await Promise.all([
        api.get('/projectgroup'),
        api.get('/projectmeeting')
      ]);

      const projects = projRes.data?.data || projRes.data || [];
      const meetings = meetRes.data?.data || meetRes.data || [];

      // Typically filter by logged-in faculty ID, but mapping all for now
      // Assuming 'projects' acts as our faculty's assigned projects here.
      setSummary({
        assignedProjects: projects.length,
        ongoingProjects: projects.filter(p => !p.Approve).length,
        completedProjects: projects.filter(p => p.Approve).length,
        meetingsThisMonth: meetings.length, // simplify to total
      });

      const pp = projects.map(p => ({
        id: p._id,
        group: p.ProjectGroupName,
        project: p.ProjectTitle,
        status: p.Approve ? "Approved" : "Pending",
      }));
      setProjectProgress(pp);

      const mr = meetings.map(m => {
        let rawDate = m.MeetingDateTime ? new Date(m.MeetingDateTime) : null;
        const dateStr = rawDate ? rawDate.toLocaleDateString() : '';
        const groupName = projects.find(g => g._id === m.ProjectGroupID)?.ProjectGroupName || 'Unknown';
        
        return {
          id: m._id,
          title: m.MeetingPurpose,
          date: dateStr,
          group: groupName,
        };
      });
      setMeetingReport(mr);

    } catch (error) {
      console.error("Error fetching report data:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      Ongoing: "bg-warning text-dark",
      Approved: "bg-success",
      Pending: "bg-secondary",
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
        <h4 className="fw-semibold">My Reports</h4>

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
          {/* ===== SUMMARY CARDS ===== */}
          <div className="row g-3 mb-4">
            <div className="col-md-3">
              <div className="card shadow-sm border-0">
                <div className="card-body">
                  <h6 className="text-muted">Assigned Projects</h6>
                  <h3 className="mb-0">{summary.assignedProjects}</h3>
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
                  <h6 className="text-muted">Completed (Approved)</h6>
                  <h3 className="mb-0">{summary.completedProjects}</h3>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card shadow-sm border-0">
                <div className="card-body">
                  <h6 className="text-muted">Meetings This Month</h6>
                  <h3 className="mb-0">{summary.meetingsThisMonth}</h3>
                </div>
              </div>
            </div>
          </div>

          <div className="row g-3">
            {/* ===== PROJECT PROGRESS TABLE ===== */}
            <div className="col-md-6">
              <div className="card shadow-sm border-0">
                <div className="card-header fw-semibold">
                  Project Progress
                </div>
                <div className="card-body p-0">
                  <table className="table table-hover mb-0">
                    <thead className="table-dark-header align-middle">
                      <tr>
                        <th>#</th>
                        <th>Group</th>
                        <th>Project</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {projectProgress.map((p, i) => (
                        <tr key={p.id}>
                          <td>{i + 1}</td>
                          <td>{p.group}</td>
                          <td>{p.project}</td>
                          <td>{getStatusBadge(p.status)}</td>
                        </tr>
                      ))}
                      {projectProgress.length === 0 && (
                        <tr>
                          <td colSpan="4" className="text-center text-muted py-3">No data available</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* ===== RECENT MEETINGS ===== */}
            <div className="col-md-6">
              <div className="card shadow-sm border-0">
                <div className="card-header fw-semibold">
                  Recent Meetings
                </div>
                <div className="card-body p-0">
                  <table className="table table-hover mb-0">
                    <thead className="table-dark-header align-middle">
                      <tr>
                        <th>#</th>
                        <th>Title</th>
                        <th>Date</th>
                        <th>Group</th>
                      </tr>
                    </thead>
                    <tbody>
                      {meetingReport.map((m, i) => (
                        <tr key={m.id}>
                          <td>{i + 1}</td>
                          <td>{m.title}</td>
                          <td>{m.date}</td>
                          <td>{m.group}</td>
                        </tr>
                      ))}
                      {meetingReport.length === 0 && (
                        <tr>
                          <td colSpan="4" className="text-center text-muted py-3">No data available</td>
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

export default FacultyReports;
