import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddReport() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    project: "",
    guide: "",
    type: "Major",
    progress: "",
  });

  function addReport() {
    const reports = JSON.parse(localStorage.getItem("reports")) || [];
    reports.push({ ...data, id: Date.now() });
    localStorage.setItem("reports", JSON.stringify(reports));
    navigate("/app/reports");
  }

  return (
    <>
      <h4 className="text-center mt-3">Add Report</h4>

      <div className="w-50 mx-auto card shadow p-4">
        <input
          className="form-control mb-3"
          placeholder="Project Name"
          value={data.project}
          onChange={(e) => setData({ ...data, project: e.target.value })}
        />

        <input
          className="form-control mb-3"
          placeholder="Guide Name"
          value={data.guide}
          onChange={(e) => setData({ ...data, guide: e.target.value })}
        />

        <select
          className="form-select mb-3"
          value={data.type}
          onChange={(e) => setData({ ...data, type: e.target.value })}
        >
          <option>Major</option>
          <option>Mini</option>
        </select>

        <input
          className="form-control mb-3"
          placeholder="Progress %"
          value={data.progress}
          onChange={(e) => setData({ ...data, progress: e.target.value })}
        />

        <button className="btn btn-primary" onClick={addReport}>
          Save Report
        </button>
      </div>
    </>
  );
}

export default AddReport;
