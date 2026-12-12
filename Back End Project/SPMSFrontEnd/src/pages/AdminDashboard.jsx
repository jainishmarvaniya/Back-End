import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

const AdminDashboard = () => {
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState([
    { title: "Total Projects", value: 0, icon: "bi-folder-fill", color: "text-primary", bg: "bg-primary-subtle" },
    { title: "Ongoing Projects", value: 0, icon: "bi-activity", color: "text-success", bg: "bg-success-subtle" },
    { title: "Upcoming Meetings", value: 0, icon: "bi-calendar-event-fill", color: "text-warning", bg: "bg-warning-subtle" },
    { title: "Pending Approvals", value: 0, icon: "bi-hourglass-split", color: "text-danger", bg: "bg-danger-subtle" },
  ]);

  const recentActivities = [
    { text: "Dashboard connected to DB!", time: "Just now", icon: "bi-check-circle-fill", color: "text-success" },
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

      // Calculate stats
      const totalProjects = projects.length;
      const completedProjects = projects.filter(p => p.Approve).length;
      const ongoingProjects = totalProjects - completedProjects;
      const pendingApprovals = ongoingProjects; // Assuming pending = ongoing/not approved, adjust as needed

      // For upcoming meetings, we can just say total scheduled ones
      const upcomingMeetings = meetings.filter(m => m.MeetingStatus === "Scheduled" || m.MeetingStatus === "Postponed").length;

      setStats([
        { title: "Total Projects", value: totalProjects, icon: "bi-folder-fill", color: "text-primary", bg: "bg-primary-subtle" },
        { title: "Ongoing Projects", value: ongoingProjects, icon: "bi-activity", color: "text-success", bg: "bg-success-subtle" },
        { title: "Upcoming Meetings", value: upcomingMeetings, icon: "bi-calendar-event-fill", color: "text-warning", bg: "bg-warning-subtle" },
        { title: "Pending Approvals", value: pendingApprovals, icon: "bi-hourglass-split", color: "text-danger", bg: "bg-danger-subtle" },
      ]);
    } catch (error) {
      console.error("Error fetching admin stats:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid py-4 px-4 fade-in-up">
      <div className="d-flex align-items-center justify-content-between mb-5">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Admin Overview</h2>
          <p className="text-muted small">Welcome back, here's what's happening today.</p>
        </div>
        <Link to="/admin/projects" className="btn btn-primary d-flex align-items-center gap-2 shadow-lg hover-scale">
          <i className="bi bi-plus-lg"></i>
          <span>New Project</span>
        </Link>
      </div>

      {loading && (
        <div className="text-center py-3">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}

      {/* Stats Row */}
      <div className="row g-4 mb-5">
        {stats.map((item, index) => (
          <div className="col-12 col-md-6 col-xl-3" key={index}>
            <div className="glass-card h-100 p-4 card-hover-effect">
              <div className="d-flex align-items-center">
                <div className={`rounded-circle p-3 d-flex align-items-center justify-content-center ${item.bg.replace('subtle', 'opacity-10')} ${item.color}`} style={{ width: 64, height: 64, backgroundColor: 'rgba(255,255,255,0.05)' }}>
                  <i className={`bi ${item.icon} fs-3`}></i>
                </div>
                <div className="ms-3">
                  <h2 className="fw-bold mb-0 text-dark display-6">{item.value}</h2>
                  <span className="text-muted small fw-medium text-uppercase tracking-wide">{item.title}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4">
        {/* Recent Activity */}
        <div className="col-lg-8">
          <div className="glass-panel rounded-4 h-100 border-0 overflow-hidden">
            <div className="glass-header px-4 py-3 d-flex align-items-center justify-content-between">
              <h5 className="fw-bold mb-0 text-dark">Recent Activity</h5>
              <button className="btn btn-sm btn-light text-primary fw-medium hover-scale">View All</button>
            </div>
            <div className="p-0">
              <div className="list-group list-group-flush">
                {recentActivities.map((item, index) => (
                  <div className="list-group-item bg-transparent border-bottom border-light border-opacity-10 py-3 px-4 d-flex align-items-start gap-3 hover-bg-light transition-colors" key={index}>
                    <div className={`${item.color} mt-1`}>
                      <i className={`bi ${item.icon} fs-5`}></i>
                    </div>
                    <div>
                      <div className="fw-medium text-dark">{item.text}</div>
                      <small className="text-muted">{item.time}</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="col-lg-4">
          <div className="glass-panel position-relative overflow-hidden rounded-4 h-100 border-0 bg-gradient-to-br from-primary/20 to-purple-500/20" style={{ background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(168, 85, 247, 0.15) 100%)' }}>
            {/* Decorative circles */}
            <div className="position-absolute translate-middle rounded-circle bg-primary opacity-10 blur-3xl" style={{ top: 0, right: -100, width: 300, height: 300, filter: 'blur(60px)' }}></div>
            <div className="position-absolute translate-middle rounded-circle bg-secondary opacity-10 blur-3xl" style={{ bottom: 0, left: -50, width: 200, height: 200, filter: 'blur(40px)' }}></div>

            <div className="p-4 position-relative z-1 h-100 d-flex flex-column">
              <h5 className="fw-bold mb-4 text-dark">Quick Actions</h5>
              <div className="d-grid gap-3 flex-grow-1">
                <Link to="/admin/projects" className="btn btn-white border-0 py-3 d-flex align-items-center justify-content-between hover-scale shadow-sm text-decoration-none">
                  <span className="fw-semibold text-dark">Manage Projects</span>
                  <div className="bg-primary bg-opacity-10 p-1 rounded-circle d-flex align-items-center justify-content-center" style={{ width: 32, height: 32 }}>
                    <i className="bi bi-folder text-primary"></i>
                  </div>
                </Link>
                <Link to="/admin/meetings" className="btn btn-transparent border border-light border-opacity-25 text-dark py-3 d-flex align-items-center justify-content-between hover-bg-light transition-colors text-decoration-none">
                  <span className="fw-medium">Schedule Meeting</span>
                  <i className="bi bi-calendar-plus text-muted"></i>
                </Link>
                <Link to="/admin/reports" className="btn btn-transparent border border-light border-opacity-25 text-dark py-3 d-flex align-items-center justify-content-between hover-bg-light transition-colors text-decoration-none">
                  <span className="fw-medium">View Reports</span>
                  <i className="bi bi-file-earmark-bar-graph text-muted"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
