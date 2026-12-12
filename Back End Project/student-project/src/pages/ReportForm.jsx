import React from "react";

function ReportForm() {
  return (
    <>
      <div className="container mt-4">
        <h3 className="fw-bold mb-3">Reports & Analytics</h3>

        <form className="card p-3 mb-4">
          <div className="row g-3">

            <div className="col-md-4">
              <label className="form-label">Project Type</label>
              <select className="form-select">
                <option>Major</option>
                <option>Mini</option>
                <option>Research</option>
              </select>
            </div>

    
            <div className="col-md-4">
              <label className="form-label">Guide Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Guide Name"
              />
            </div>

   
            <div className="col-md-4">
              <label className="form-label">Progress</label>
              <select className="form-select">
                <option>All</option>
                <option>Completed</option>
                <option>In Progress</option>
              </select>
            </div>

          </div>

          <div className="mt-4">
            <button className="btn btn-primary me-2" type="submit">
              Generate Report
            </button>
            <button type="reset" className="btn btn-secondary">
              Reset
            </button>
          </div>
        </form>

        <div className="mb-3">
          <button className="btn btn-success me-2">
            Export to Excel
          </button>
          <button className="btn btn-danger">
            Export to PDF
          </button>
        </div>
      </div>
    </>
  );
}

export default ReportForm;
