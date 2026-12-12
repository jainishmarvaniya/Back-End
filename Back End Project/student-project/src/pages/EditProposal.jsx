import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";

function EditProposal() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState({});

  useEffect(() => {
    const proposals = JSON.parse(localStorage.getItem("proposals")) || [];
    const proposal = proposals.find((p) => p.id == id);
    setData(proposal);
  }, [id]);

  function updateProposal() {
    const proposals = JSON.parse(localStorage.getItem("proposals")) || [];
    const updated = proposals.map((p) =>
      p.id == id ? data : p
    );
    localStorage.setItem("proposals", JSON.stringify(updated));
    navigate("/app/proposal");
  }

  return (
    <>
      <h4 className="text-center mt-3">Edit Proposal</h4>

      <div className="card shadow p-4 w-50 mx-auto">
        <input
          className="form-control mb-3"
          value={data?.title || ""}
          onChange={(e) => setData({ ...data, title: e.target.value })}
        />

        <textarea
          className="form-control mb-3"
          rows="4"
          value={data?.description || ""}
          onChange={(e) => setData({ ...data, description: e.target.value })}
        />

        <input
          className="form-control mb-3"
          value={data?.file || ""}
          onChange={(e) => setData({ ...data, file: e.target.value })}
        />

        <button className="btn btn-primary me-2 mb-2 w-100" onClick={updateProposal}>
          Update
        </button>

        <Link to="/app/proposal" className="btn btn-secondary">
          Back
        </Link>
      </div>
    </>
  );
}

export default EditProposal;
