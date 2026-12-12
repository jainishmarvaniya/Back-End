import React from 'react'

function ProposalForm() {
  return (
    <>
      <h4 className="mb-3 text-center mb-3 mt-3">Submit Project Proposal</h4>
  
<div className="d-flex justify-content-center mb-4">
  <div className="card shadow p-4 w-75">
    <label>Project Title:</label>
    <input
      className="form-control mb-3"
      placeholder="Project Title"
    />

    <label>Description:</label>
    <textarea
      className="form-control mb-3"
      rows="4"
      placeholder="Description"
    ></textarea>

    <label>Upload Proposal Document:</label>
    <input type="file" className="form-control mb-3" />

    <button className="btn btn-primary w-100">Submit</button>
  </div>
</div>


    </>
  )
}

export default ProposalForm
