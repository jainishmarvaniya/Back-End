import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";

function EditReport() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState({});

  useEffect(() => {
    const reports = JSON.parse(localStorage.getItem("reports")) || [];
    const report = reports.find((r) => r.id == id);
    setData(report);
  }, [id]);

  function updateReport() {
    const reports = JSON.parse(localStorage.getItem("reports")) || [];
    const updated = reports.map((r) =>
      r.id == id ? data : r
    );
    localStorage.setItem("reports", JSON.stringify(updated));
    navigate("/app/reports");
  }

  return (
    <>
      <h4 className="text-center mt-3">Edit Report</h4>

      <div className="w-50 mx-auto card shadow p-4">
        <input
          className="form-control mb-3"
          value={data?.project || ""}
          onChange={(e) => setData({ ...data, project: e.target.value })}
        />

        <input
          className="form-control mb-3"
          value={data?.guide || ""}
          onChange={(e) => setData({ ...data, guide: e.target.value })}
        />

        <select
          className="form-select mb-3"
          value={data?.type || "Major"}
          onChange={(e) => setData({ ...data, type: e.target.value })}
        >
          <option>Major</option>
          <option>Mini</option>
        </select>

        <input
          className="form-control mb-3"
          value={data?.progress || ""}
          onChange={(e) => setData({ ...data, progress: e.target.value })}
        />

        <button className="btn btn-primary me-2 mb-2 w-100" onClick={updateReport}>
          Update
        </button>

        <Link to="/app/reports" className="btn btn-secondary">
          Back
        </Link>
      </div>
    </>
  );
}

export default EditReport;
