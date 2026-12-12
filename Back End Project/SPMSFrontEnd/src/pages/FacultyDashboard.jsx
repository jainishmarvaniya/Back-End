import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

const FacultyDashboard = () => {
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState([
    { title: "Projects Assigned", value: 0, icon: "bi-journal-check", color: "text-primary", bg: "bg-primary-subtle" },
    { title: "Ongoing Supervisions", value: 0, icon: "bi-people-fill", color: "text-info", bg: "bg-info-subtle" },
    { title: "Today's Meetings", value: 0, icon: "bi-calendar-event", color: "text-warning", bg: "bg-warning-subtle" },
    { title: "Pending Reviews", value: 0, icon: "bi-clipboard-check", color: "text-danger", bg: "bg-danger-subtle" },
  ]);

  const todayTasks = [
    { title: "Review tasks assigned", time: "All Day", tag: "General", tagColor: "bg-primary text-white" },
  ];

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [projRes, meetRes] = await Promise.all([
        api.get('/projectgroup'),
        api.get('/projectmeeting')
      ]);

      const projects = projRes.data?.data || projRes.data || [];
      const meetings = meetRes.data?.data || meetRes.data || [];

      // Calculate stats based on fetched data
      // For faculty, we assume the fetched list is their assigned projects (filtered by backend or just mapped for demo)
      const assignedProjects = projects.length;
      const ongoing = projects.filter(p => !p.Approve).length;
      
      const todayString = new Date().toISOString().split("T")[0];
      const todaysMeetings = meetings.filter(m => m.MeetingDateTime?.startsWith(todayString)).length;

      const pendingReviews = ongoing; // simplified mapping

      setStats([
        { title: "Projects Assigned", value: assignedProjects, icon: "bi-journal-check", color: "text-primary", bg: "bg-primary-subtle" },
        { title: "Ongoing Supervisions", value: ongoing, icon: "bi-people-fill", color: "text-info", bg: "bg-info-subtle" },
        { title: "Today's Meetings", value: todaysMeetings, icon: "bi-calendar-event", color: "text-warning", bg: "bg-warning-subtle" },
        { title: "Pending Reviews", value: pendingReviews, icon: "bi-clipboard-check", color: "text-danger", bg: "bg-danger-subtle" },
      ]);
    } catch (error) {
      console.error("Error fetching faculty stats:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid py-4 px-4 fade-in-up">
      <div className="d-flex align-items-center justify-content-between mb-5">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Faculty Dashboard</h2>
          <p className="text-muted">Overview of your academic responsibilities</p>
        </div>
        <div className="text-end glass-panel px-3 py-2 rounded-3 text-muted small d-flex align-items-center gap-2">
          <i className="bi bi-calendar3 text-primary"></i>
          {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>

      {loading && (
        <div className="text-center py-3">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}

      <div className="row g-4 mb-5">
        {stats.map((item, index) => (
          <div className="col-12 col-md-6 col-xl-3" key={index}>
            <div className="glass-card h-100 p-4 position-relative overflow-hidden group">
              <div className="d-flex align-items-start justify-content-between mb-3 position-relative z-2">
                <div className={`rounded-circle p-3 d-flex align-items-center justify-content-center ${item.bg.replace('subtle', 'opacity-10')} ${item.color}`} style={{ width: 56, height: 56, backgroundColor: 'rgba(255,255,255,0.05)' }}>
                  <i className={`bi ${item.icon} fs-3`}></i>
                </div>
                <div className="dropdown">
                  <button className="btn btn-sm text-muted p-0 hover-scale" type="button"><i className="bi bi-three-dots-vertical"></i></button>
                </div>
              </div>
              <h1 className="fw-bold mb-1 text-dark display-5">{item.value}</h1>
              <div className="text-muted small fw-medium text-uppercase tracking-wider">{item.title}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="glass-panel rounded-4 h-100 border-0 overflow-hidden">
            <div className="glass-header px-4 py-3 d-flex align-items-center justify-content-between">
              <h5 className="fw-bold mb-0 text-dark">Today's Tasks</h5>
              <button className="btn btn-sm btn-primary d-flex align-items-center gap-2">
                <i className="bi bi-plus-lg"></i><span className="d-none d-sm-inline">Add Task</span>
              </button>
            </div>
            <div className="p-0">
              <div className="list-group list-group-flush">
                {todayTasks.map((task, i) => (
                  <div className="list-group-item bg-transparent border-bottom border-light border-opacity-10 py-3 px-4 hover-bg-light transition-colors" key={i}>
                    <div className="d-flex align-items-center justify-content-between">
                      <div className="d-flex align-items-center gap-3">
                        <div className="form-check">
                          <input className="form-check-input bg-transparent border-secondary" type="checkbox" id={`taskCheck${i}`} />
                        </div>
                        <div>
                          <label className="form-check-label fw-semibold text-dark mb-1" htmlFor={`taskCheck${i}`}>{task.title}</label>
                          <div className="small text-muted d-flex align-items-center gap-2">
                            <i className="bi bi-clock text-primary"></i> {task.time}
                          </div>
                        </div>
                      </div>
                      <span className={`badge rounded-pill fw-medium px-3 py-2 ${task.tagColor} bg-opacity-75`}>{task.tag}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="glass-panel rounded-4 h-100 border-0 overflow-hidden">
            <div className="glass-header px-4 py-3">
              <h5 className="fw-bold mb-0 text-dark">Quick Actions</h5>
            </div>
            <div className="p-4">
              <div className="d-grid gap-3">
                <Link to="/faculty/meetings" className="btn btn-white py-3 d-flex align-items-center gap-2 text-start hover-scale text-decoration-none text-dark">
                  <i className="bi bi-calendar-plus text-primary fs-5"></i>
                  <span className="fw-medium">Schedule Meeting</span>
                </Link>
                <Link to="/faculty/projects" className="btn btn-white py-3 d-flex align-items-center gap-2 text-start hover-scale text-decoration-none text-dark">
                  <i className="bi bi-people text-info fs-5"></i>
                  <span className="fw-medium">View My Groups</span>
                </Link>
                <Link to="/faculty/reports" className="btn btn-white py-3 d-flex align-items-center gap-2 text-start hover-scale text-decoration-none text-dark">
                  <i className="bi bi-journal-text text-warning fs-5"></i>
                  <span className="fw-medium">Review Proposals</span>
                </Link>
              </div>

              <div className="mt-4 pt-4 border-top border-light border-opacity-10">
                <h6 className="fw-bold small text-uppercase text-muted mb-3">Upcoming Deadline</h6>
                <div className="p-3 rounded-3 border border-warning border-opacity-25 bg-warning bg-opacity-10">
                  <div className="d-flex align-items-center gap-2 mb-1">
                    <i className="bi bi-exclamation-triangle-fill text-warning"></i>
                    <div className="fw-bold text-dark">Final Project Submission</div>
                  </div>
                  <div className="small text-muted ms-4">Due in 5 days</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacultyDashboard;
