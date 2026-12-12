function Footer() {
  return (
    <footer className="bg-dark text-white mt-4 pt-3">
      <div className="container">
        <div className="row text-center text-md-start">

          <div className="col-md-4 mb-3">
            <h6 className="text-uppercase">SPMS</h6>
            <p className="small">
              Student Project Management System helps manage academic projects,
              guides, meetings, and reports efficiently.
            </p>
          </div>

          <div className="col-md-4 mb-3">
            <h6 className="text-uppercase">Quick Links</h6>
            <ul className="list-unstyled">
              <li><a href="/" className="text-white text-decoration-none">Dashboard</a></li>
              <li><a href="/app/group" className="text-white text-decoration-none">Group</a></li>
              <li><a href="/app/proposal" className="text-white text-decoration-none">Proposal</a></li>
              <li><a href="/app/meeting" className="text-white text-decoration-none">Meetings</a></li>
              <li><a href="/app/reports" className="text-white text-decoration-none">Reports</a></li>
            </ul>
          </div>

   
          <div className="col-md-4 mb-3">
            <h6 className="text-uppercase">Contact</h6>
            <p className="small mb-1">📧 spms@college.edu</p>
            <p className="small mb-1">📞 +91 98765 43210</p>
            <p className="small">🏫 Engineering College</p>
          </div>

        </div>

        <hr className="border-secondary" />


        <div className="text-center pb-2 small">
          © 2025 Student Project Management System | All Rights Reserved
        </div>
      </div>
    </footer>
  );
}

export default Footer;
