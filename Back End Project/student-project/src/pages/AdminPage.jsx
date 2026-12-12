import React from 'react';

function AdminPage() {
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h2 className="mb-0">Admin Dashboard</h2>
            </div>
            <div className="card-body">
              <p>Welcome, Admin! You have access to all administrative functions.</p>
              <div className="row">
                <div className="col-md-4">
                  <div className="card bg-light mb-3">
                    <div className="card-body text-center">
                      <h5>Manage Users</h5>
                      <p>View and edit user accounts.</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card bg-light mb-3">
                    <div className="card-body text-center">
                      <h5>Reports</h5>
                      <p>Generate system reports.</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card bg-light mb-3">
                    <div className="card-body text-center">
                      <h5>Settings</h5>
                      <p>Configure system settings.</p>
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

export default AdminPage;