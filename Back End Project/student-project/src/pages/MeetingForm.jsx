import React from 'react'

function MeetingForm() {
  return (
    <>
       <h4 className="mb-3 text-center mb-3 mt-3">Schedule Meeting</h4>

       <div className="d-flex justify-content-center mb-4">
  <div className="card shadow p-4 w-50">
    <label>Date:</label>
    <input type="date" className="form-control mb-3" />

    <label>Time:</label>
    <input type="time" className="form-control mb-3" />

    <label>Agenda:</label>
    <input className="form-control mb-3" placeholder="Agenda" />
    <label>Meeting Location:</label>
    <input className="form-control mb-3" placeholder="Meeting Location" />

    <label>Meeting Notes:</label>
    <textarea className="form-control mb-3" placeholder="Meeting Notes" rows="3"></textarea>

     <button className="btn btn-primary w-100">Schedule</button>
  </div>
</div>

    </>
  )
}

export default MeetingForm
