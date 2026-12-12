import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddMeeting() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    date: "",
    time: "",
    agenda: "",
  });

  function addMeeting() {
    const meetings = JSON.parse(localStorage.getItem("meetings")) || [];
    meetings.push({ ...data, id: Date.now() });
    localStorage.setItem("meetings", JSON.stringify(meetings));
    navigate("/app/meeting");
  }

  return (
    <>
      <h4 className="text-center mt-3">Schedule Meeting</h4>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-6 col-lg-4">
            <div className="card shadow p-4">
              <label>Date</label>
              <input
                type="date"
                className="form-control mb-3"
                value={data.date}
                onChange={(e) => setData({ ...data, date: e.target.value })}
              />

              <label>Time</label>
              <input
                type="time"
                className="form-control mb-3"
                value={data.time}
                onChange={(e) => setData({ ...data, time: e.target.value })}
              />

              <label>Agenda</label>
              <input
                className="form-control mb-3"
                value={data.agenda}
                onChange={(e) => setData({ ...data, agenda: e.target.value })}
              />

              <button className="btn btn-primary" onClick={addMeeting}>
                Save Meeting
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AddMeeting;
