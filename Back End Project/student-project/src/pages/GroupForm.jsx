import React from 'react'

function GroupForm() {
  return (
    <>
       <h3 className="text-center mt-4 mb-3">Add New Group</h3>
       <div className="card shadow p-4 col-md-6 mx-auto mb-4">
        <label>Project Name:</label>
        <input type="text" className="form-control mb-3" placeholder="Project Name"/>
        
        <label>Group Name:</label>
        <input
          type="text"
          className="form-control mb-3"
          placeholder="Group Name"
        />
        
        <label>Project Type:</label>
        <select className="form-select mb-3">
          <option>Major</option>
          <option>Mini</option>
          <option>Research</option>
        </select>

        <label>Project Area:</label>
        <input
          type="text"
          className="form-control mb-3"
          placeholder="Project Area"
        />

        <label>Project Description:</label>
        <input
          type="text"
          className="form-control mb-3"
          placeholder="Project Description"
        />

        <label>Description:</label>
        <textarea className="form-control mb-3" placeholder="Group Description" rows="3"></textarea>
        
        <label>Guide Name:</label>
        <input
          type="text"
          className="form-control mb-3"
          placeholder="Guide Name"
        />

        <label>Guide StaffName:</label>
        <input
          type="text"
          className="form-control mb-3"
          placeholder="Staff Name"
        />

        <div className="text-center">
          <button className="btn btn-primary">Add Group</button>
        </div>
      </div>

    </>
  )
}

export default GroupForm
