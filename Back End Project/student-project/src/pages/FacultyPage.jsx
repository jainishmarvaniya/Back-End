import React from 'react';

function FacultyPage() {
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow">
            <div className="card-header bg-success text-white">
              <h2 className="mb-0">Faculty Dashboard</h2>
            </div>
            <div className="card-body">
              <p>Welcome, Faculty! Manage your courses and students.</p>
              <div className="row">
                <div className="col-md-4">
                  <div className="card bg-light mb-3">
                    <div className="card-body text-center">
                      <h5>My Courses</h5>
                      <p>View assigned courses.</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card bg-light mb-3">
                    <div className="card-body text-center">
                      <h5>Students</h5>
                      <p>Manage student records.</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card bg-light mb-3">
                    <div className="card-body text-center">
                      <h5>Assignments</h5>
                      <p>Create and grade assignments.</p>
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

export default FacultyPage;