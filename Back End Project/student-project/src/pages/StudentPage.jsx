import React from 'react';

function StudentPage() {
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow">
            <div className="card-header bg-info text-white">
              <h2 className="mb-0">Student Dashboard</h2>
            </div>
            <div className="card-body">
              <p>Welcome, Student! Access your courses and grades.</p>
              <div className="row">
                <div className="col-md-4">
                  <div className="card bg-light mb-3">
                    <div className="card-body text-center">
                      <h5>My Courses</h5>
                      <p>View enrolled courses.</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card bg-light mb-3">
                    <div className="card-body text-center">
                      <h5>Grades</h5>
                      <p>Check your grades.</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card bg-light mb-3">
                    <div className="card-body text-center">
                      <h5>Assignments</h5>
                      <p>Submit assignments.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentPage;