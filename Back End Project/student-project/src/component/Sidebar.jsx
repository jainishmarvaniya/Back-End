import React from "react";

function Sidebar() {
  return (
    <div className="bg-dark text-white">

      {/* Toggle Button */}
      <nav className="navbar navbar-dark bg-dark">
        <div className="container-fluid">
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#sidebarToggle"
            aria-controls="sidebarToggle"
            aria-expanded="true"
            aria-label="Toggle sidebar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
        </div>
      </nav>

      {/* Collapsible Content */}
      <div className="collapse show" id="sidebarToggle">
        <div className="p-3">

          <h5 className="mb-3">SPMS Menu</h5>

          <ul className="nav flex-column gap-2">
            <li className="nav-link text-white">Dashboard</li>
            <li className="nav-link text-white">Group</li>
            <li className="nav-link text-white">Proposal</li>
            <li className="nav-link text-white">Meeting</li>
            <li className="nav-link text-white">Reports</li>
            <li className="nav-link text-white">Profile</li>
          </ul>

        </div>
      </div>

    </div>
  );
}

export default Sidebar;
