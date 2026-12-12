import { Link } from "react-router-dom";

function Dashboard() {

  const statCard = (bg) => ({
    borderRadius: "18px",
    background: bg,
    cursor: "pointer",
    animation: "fadeUp 0.8s ease forwards",
    transition: "all 0.4s ease",
  });

  const hoverCard = {
    borderRadius: "18px",
    cursor: "pointer",
    animation: "fadeUp 1s ease forwards",
    transition: "all 0.4s ease",
    background: "rgba(255,255,255,0.85)",
    backdropFilter: "blur(6px)",
  };

  return (
    <div className="container mt-4" style={{ animation: "fadeIn 0.8s ease" }}>


      <style>{`
        @keyframes fadeIn {
          from { opacity: 0 }
          to { opacity: 1 }
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(25px) }
          to { opacity: 1; transform: translateY(0) }
        }

        .stat-hover:hover {
          transform: translateY(-10px) scale(1.03);
          box-shadow: 0 20px 40px rgba(0,0,0,0.25);
        }

        .glow:hover {
          box-shadow: 0 0 25px rgba(59,130,246,0.6);
        }

        .table-hover tbody tr:hover {
          background-color: rgba(59,130,246,0.08);
          transition: 0.3s;
        }
      `}</style>


      <h2 className="fw-bold mb-4">
        📊 Dashboard <span className="text-primary">Overview</span>
      </h2>
      <div className="row mb-4 g-4">

        <div className="col-md-4">
          <div
            className="card text-white text-center shadow stat-hover glow"
            style={statCard("linear-gradient(135deg,#2563eb,#1e3a8a)")}
          >
            <div className="card-body py-4">
              <h6 className="opacity-75">Total Projects</h6>
              <h1 className="fw-bold">3</h1>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div
            className="card text-dark text-center shadow stat-hover"
            style={statCard("linear-gradient(135deg,#fde047,#facc15)")}
          >
            <div className="card-body py-4">
              <h6 className="opacity-75">Total Meetings</h6>
              <h1 className="fw-bold">2</h1>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div
            className="card text-white text-center shadow stat-hover"
            style={statCard("linear-gradient(135deg,#ef4444,#991b1b)")}
          >
            <div className="card-body py-4">
              <h6 className="opacity-75">Pending Actions</h6>
              <h1 className="fw-bold">4</h1>
            </div>
          </div>
        </div>

      </div>

     
      <div className="row mb-5 g-4">

        {[
          { to: "/app/group", title: "Groups", desc: "Manage project groups & members", icon: "👥" },
          { to: "/app/proposal", title: "Proposals", desc: "Submit & track proposals", icon: "📄" },
          { to: "/app/meeting", title: "Meetings", desc: "Schedule & manage meetings", icon: "📅" },
          { to: "/app/reports", title: "Reports", desc: "Upload & review reports", icon: "📑" },
        ].map((item, i) => (
          <div className="col-md-3" key={i}>
            <Link to={item.to} className="text-decoration-none text-dark">
              <div
                className="card shadow-sm h-100"
                style={hoverCard}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-12px) scale(1.04)";
                  e.currentTarget.style.boxShadow = "0 18px 40px rgba(0,0,0,0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0) scale(1)";
                  e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.1)";
                }}
              >
                <div className="card-body text-center py-4">
                  <div style={{ fontSize: "42px" }}>{item.icon}</div>
                  <h5 className="fw-bold mt-2">{item.title}</h5>
                  <p className="text-muted small mb-0">{item.desc}</p>
                </div>
              </div>
            </Link>
          </div>
        ))}

      </div>

      <div className="card mb-4 shadow-sm" style={{ borderRadius: "18px", animation: "fadeUp 1.2s ease" }}>
        <div className="card-header fw-bold">📌 Project Details</div>
        <div className="card-body table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>Project Name</th>
                <th>Type</th>
                <th>Guide</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>AI App</td>
                <td>Major</td>
                <td>Dr. Kumar</td>
                <td><span className="badge bg-warning text-dark">In Progress</span></td>
              </tr>
              <tr>
                <td>Web Portal</td>
                <td>Mini</td>
                <td>Prof. Mehta</td>
                <td><span className="badge bg-success">Completed</span></td>
              </tr>
              <tr>
                <td>Student System</td>
                <td>Mini</td>
                <td>Prof. Shah</td>
                <td><span className="badge bg-warning text-dark">In Progress</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="row g-4">

        <div className="col-md-6">
          <div className="card shadow-sm h-100" style={{ borderRadius: "18px", animation: "fadeUp 1.4s ease" }}>
            <div className="card-header fw-bold">🗓 Meeting Schedule</div>
            <div className="card-body">
              <ul className="list-group">
                <li className="list-group-item">Project Review – 10 Jan 2026 – 11:00 AM</li>
                <li className="list-group-item">Guide Discussion – 15 Jan 2026 – 2:00 PM</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card shadow-sm h-100" style={{ borderRadius: "18px", animation: "fadeUp 1.6s ease" }}>
            <div className="card-header fw-bold">⏳ Pending Actions</div>
            <div className="card-body">
              <ol className="mb-0">
                <li>Submit project proposal</li>
                <li>Prepare presentation slides</li>
                <li>Upload weekly report</li>
                <li>Fix project bugs</li>
              </ol>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;
