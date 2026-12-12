import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";

function EditMeeting() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState({});

  useEffect(() => {
    const meetings = JSON.parse(localStorage.getItem("meetings")) || [];
    const meeting = meetings.find((m) => m.id == id);
    setData(meeting);
  }, [id]);

  function updateMeeting() {
    const meetings = JSON.parse(localStorage.getItem("meetings")) || [];
    const updated = meetings.map((m) =>
      m.id == id ? data : m
    );
    localStorage.setItem("meetings", JSON.stringify(updated));
    navigate("/app/meeting");
  }

  return (
    <>
      <h4 className="text-center mt-3">Edit Meeting</h4>

      <div className="w-50 mx-auto card shadow p-4">
        <label>Date</label>
        <input
          type="date"
          className="form-control mb-3"
          value={data?.date || ""}
          onChange={(e) => setData({ ...data, date: e.target.value })}
        />

        <label>Time</label>
        <input
          type="time"
          className="form-control mb-3"
          value={data?.time || ""}
          onChange={(e) => setData({ ...data, time: e.target.value })}
        />

        <label>Agenda</label>
        <input
          className="form-control mb-3"
          value={data?.agenda || ""}
          onChange={(e) => setData({ ...data, agenda: e.target.value })}
        />

        <button className="btn btn-primary me-2 mb-2 w-100" onClick={updateMeeting}>
          Update
        </button>

        <Link to="/app/meeting" className="btn btn-secondary">
          Back
        </Link>
      </div>
    </>
  );
}

export default EditMeeting;
