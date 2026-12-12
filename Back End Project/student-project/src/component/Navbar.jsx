import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleNavigate = (path) => {
    const offcanvasEl = document.getElementById("spmsOffcanvas");
    if (offcanvasEl && window.bootstrap) {
      const bsOffcanvas =
        window.bootstrap.Offcanvas.getInstance(offcanvasEl) ||
        new window.bootstrap.Offcanvas(offcanvasEl);
      bsOffcanvas.hide();
    }
    navigate(path);
  };

  const profileData = JSON.parse(localStorage.getItem("profileData")) || {};
  const profilePhoto =
    profileData.photo || "https://via.placeholder.com/40";

  const menuBtn = {
    width: "100%",
    background: "transparent",
    border: "none",
    color: "white",
    textAlign: "left",
    padding: "12px 16px",
    margin: "4px 0",
    borderRadius: "10px",
    fontSize: "15px",
    fontWeight: "500",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    cursor: "pointer",
  };

  return (
    <>
 
      <nav
        className="navbar fixed-top"
        style={{
          background: "linear-gradient(90deg, #1f2933, #111827)",
          boxShadow: "0 2px 10px rgba(0,0,0,0.4)",
        }}
      >
        <div className="container-fluid d-flex justify-content-between">

          <div className="d-flex align-items-center gap-3">
            <button
              className="navbar-toggler bg-white border border-white"
              type="button"
              data-bs-toggle="offcanvas"
              data-bs-target="#spmsOffcanvas"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <span style={{ color: "white", fontWeight: "700", fontSize: "20px" }}>
              SPMS
            </span>
          </div>

          <div className="d-flex align-items-center gap-3">
            <img
              src={profilePhoto}
              alt="profile"
              width="30"
              height="30"
              className="rounded-circle"
              style={{
                border: "2px solid white",
                cursor: "pointer",
                objectFit: "cover",
              }}
              onClick={() => navigate("/app/profile")}
            />

            <button
              onClick={() => navigate("/")}
              style={{
                background: "#facc15",
                border: "none",
                padding: "6px 14px",
                borderRadius: "8px",
                fontWeight: "600",
              }}
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div
        className="offcanvas offcanvas-start text-white"
        id="spmsOffcanvas"
        tabIndex="-1"
        style={{
          width: "280px",
          background: "linear-gradient(180deg, #111827, #020617)",
        }}
      >
        <div
          className="offcanvas-header"
          style={{ borderBottom: "1px solid #374151" }}
        >
          <h5 style={{ fontWeight: "700" }}>SPMS Menu</h5>
          <button className="btn-close btn-close-white" data-bs-dismiss="offcanvas"></button>
        </div>

        <div className="offcanvas-body p-2">
          <ul className="navbar-nav">

            <li><button style={menuBtn} onClick={() => handleNavigate("/app/dashboard")}>📊 Dashboard</button></li>
            <li><button style={menuBtn} onClick={() => handleNavigate("/app/group")}>👥 Groups List</button></li>
            <li><button style={menuBtn} onClick={() => handleNavigate("/app/proposal")}>📄 Proposal List</button></li>
            <li><button style={menuBtn} onClick={() => handleNavigate("/app/meeting")}>📅 Scheduled Meetings</button></li>
            <li><button style={menuBtn} onClick={() => handleNavigate("/app/reports")}>📑 Reports List</button></li>

            <hr style={{ borderColor: "#374151" }} />

            <li><button style={menuBtn} onClick={() => handleNavigate("/app/group/add")}>➕ Add Group</button></li>
            <li><button style={menuBtn} onClick={() => handleNavigate("/app/proposal/submit")}>📤 Submit Proposal</button></li>
            <li><button style={menuBtn} onClick={() => handleNavigate("/app/meeting/schedule")}>🗓 Schedule Meeting</button></li>
            <li><button style={menuBtn} onClick={() => handleNavigate("/app/report/form")}>📝 Generate Report</button></li>

            <hr style={{ borderColor: "#374151" }} />

            <li><button style={menuBtn} onClick={() => handleNavigate("/app/profile")}>👤 Profile</button></li>

          </ul>
        </div>
      </div>

      <div style={{ height: "60px" }}></div>
    </>
  );
}

export default Navbar;
