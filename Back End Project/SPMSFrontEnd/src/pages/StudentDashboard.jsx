import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

const StudentDashboard = () => {
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState([
    { title: "Project Status", value: "Pending", icon: "bi-check-circle-fill", color: "text-success", bg: "bg-success-subtle" },
    { title: "Next Meeting", value: "None", icon: "bi-calendar-event", color: "text-primary", bg: "bg-primary-subtle" },
    { title: "Documents", value: "0 Uploaded", icon: "bi-file-earmark-text", color: "text-info", bg: "bg-info-subtle" },
    { title: "Attendance", value: "N/A", icon: "bi-pie-chart-fill", color: "text-warning", bg: "bg-warning-subtle" },
  ]);

  const [announcements, setAnnouncements] = useState([]);
  const [projectProgress, setProjectProgress] = useState(0);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const studentId = localStorage.getItem('userId');

      const [projRes, meetRes, docRes, notifRes, attendRes] = await Promise.all([
        api.get('/projectgroup'),
        api.get('/projectmeeting'),
        studentId ? api.get(`/document?studentId=${studentId}`) : Promise.resolve({ data: [] }),
        studentId ? api.get(`/notification?RecipientID=${studentId}`).catch(() => ({ data: [] })) : Promise.resolve({ data: [] }),
        studentId ? api.get(`/projectmeetingattendance?StudentID=${studentId}`).catch(() => ({ data: [] })) : Promise.resolve({ data: [] })
      ]);

      const projects = projRes.data?.data || projRes.data || [];
      const meetings = meetRes.data?.data || meetRes.data || [];
      const documents = docRes.data?.data || docRes.data || [];
      const notifications = notifRes.data?.data || notifRes.data || [];
      const attendance = attendRes.data?.data || attendRes.data || [];

      if (notifications.length > 0) {
        const sortedNotifs = [...notifications].sort((a, b) => new Date(b.Created) - new Date(a.Created)).slice(0, 5);
        setAnnouncements(sortedNotifs.map(n => {
          const d = new Date(n.Created);
          return {
            text: n.Message,
            date: `${d.toLocaleDateString()} ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
            badge: n.Type || "Info"
          };
        }));
      } else {
        setAnnouncements([{ text: "Welcome to your student dashboard!", date: "Today", badge: "Info" }]);
      }

      let projectStatus = "None";
      if (projects.length > 0) {
        projectStatus = projects[0].Approve ? "Approved" : "Pending";
      }

      // Next meeting
      let nextMeetingDate = "None";
      const scheduledMeetings = meetings.filter(m => m.MeetingStatus === "Scheduled" || m.MeetingStatus === "Postponed");
      if (scheduledMeetings.length > 0) {
        const rawDate = new Date(scheduledMeetings[0].MeetingDateTime);
        nextMeetingDate = isNaN(rawDate) ? "Soon" : rawDate.toLocaleDateString();
      }

      // Attendance
      let attendanceStat = "N/A";
      if (attendance.length > 0) {
        const presentCount = attendance.filter(a => a.IsPresent).length;
        attendanceStat = `${Math.round((presentCount / attendance.length) * 100)}%`;
      } else {
        if (meetings.filter(m => m.MeetingStatus === "Completed").length > 0) attendanceStat = "0%";
      }

      // Project Progress
      let progress = 0;
      if (meetings.length > 0) {
        const completed = meetings.filter(m => m.MeetingStatus === "Completed").length;
        progress = Math.round((completed / meetings.length) * 100);
      }
      setProjectProgress(progress);

      setStats([
        { title: "Project Status", value: projectStatus, icon: "bi-check-circle-fill", color: "text-success", bg: "bg-success-subtle" },
        { title: "Next Meeting", value: nextMeetingDate, icon: "bi-calendar-event", color: "text-primary", bg: "bg-primary-subtle" },
        { title: "Documents", value: `${documents.length} Uploaded`, icon: "bi-file-earmark-text", color: "text-info", bg: "bg-info-subtle" },
        { title: "Attendance", value: attendanceStat, icon: "bi-pie-chart-fill", color: "text-warning", bg: "bg-warning-subtle" },
      ]);
    } catch (error) {
      console.error("Error fetching student stats:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid py-4 px-4 fade-in-up">
      <div className="d-flex align-items-center justify-content-between mb-5">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Student Dashboard</h2>
          <p className="text-muted">Track your project progress</p>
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
              </div>
              <h3 className="fw-bold mb-1 text-dark">{item.value}</h3>
              <div className="text-muted small fw-medium text-uppercase tracking-wider">{item.title}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="glass-panel rounded-4 h-100 border-0 overflow-hidden">
            <div className="glass-header px-4 py-3 d-flex align-items-center justify-content-between">
              <h5 className="fw-bold mb-0 text-dark">Announcements</h5>
              {announcements.length > 0 && <span className="badge bg-danger bg-opacity-10 text-danger border border-danger border-opacity-25 rounded-pill">{announcements.length} New</span>}
            </div>
            <div className="p-0">
              <div className="list-group list-group-flush">
                {announcements.map((note, i) => (
                  <div className="list-group-item bg-transparent border-bottom border-light border-opacity-10 py-3 px-4 hover-bg-light transition-colors" key={i}>
                    <div className="d-flex flex-column flex-sm-row align-items-start align-items-sm-center justify-content-between gap-2">
                      <div className="d-flex align-items-center gap-3">
                        <div className="bg-white bg-opacity-5 rounded p-2 text-center text-muted" style={{ minWidth: 50 }}>
                          <small className="d-block text-uppercase fw-bold" style={{ fontSize: '0.65rem' }}>{note.date.split(' ')[0]}</small>
                          <div className="fw-bold text-dark">{note.date.split(' ')[1] || 'now'}</div>
                        </div>
                        <span className="fw-medium text-dark">{note.text}</span>
                      </div>
                      <span className={`badge rounded-pill fw-normal px-3 ${note.badge === 'Urgent' ? 'bg-danger text-white' : 'bg-light text-dark'}`}>{note.badge}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="glass-panel rounded-4 h-100 border-0 overflow-hidden">
            <div className="p-4 text-center d-flex flex-column justify-content-center h-100">
              <div className="mb-4">
                <div className="position-relative mx-auto" style={{ width: 140, height: 140 }}>
                  <svg className="w-100 h-100" viewBox="0 0 36 36">
                    <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
                    <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831" fill="none" stroke="#6366f1" strokeWidth="2" strokeDasharray={`${projectProgress}, 100`} strokeLinecap="round" />
                  </svg>
                  <div className="position-absolute top-50 start-50 translate-middle text-center">
                    <div className="h3 fw-bold mb-0 text-dark">{projectProgress}%</div>
                    <div className="small text-muted" style={{ fontSize: '0.6rem' }}>COMPLETE</div>
                  </div>
                </div>
                <h5 className="fw-bold mt-4 text-dark">Project Progress</h5>
                <p className="text-muted small">You are on track to complete your project on time.</p>
              </div>

              <div className="d-grid gap-3">
                <Link to="/student/documents" className="btn btn-success d-flex align-items-center justify-content-center gap-2 py-2 shadow-lg hover-scale text-decoration-none">
                  <i className="bi bi-cloud-upload"></i> Uploaded Document for faculty
                </Link>
                <Link to="/student/meetings" className="btn btn-white d-flex align-items-center justify-content-center gap-2 py-2 hover-scale text-decoration-none text-dark border">
                  <i className="bi bi-calendar-check text-primary"></i> View Meetings
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
