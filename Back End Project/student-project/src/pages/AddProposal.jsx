import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddProposal() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    title: "",
    description: "",
    file: "",
  });

  function submitProposal() {
    const proposals = JSON.parse(localStorage.getItem("proposals")) || [];
    proposals.push({ ...data, id: Date.now() });
    localStorage.setItem("proposals", JSON.stringify(proposals));
    navigate("/app/proposal");
  }

  return (
    <>
      <h4 className="text-center mt-3">Submit Proposal</h4>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-6 col-lg-4">
            <div className="card shadow p-4">
              <input
                className="form-control mb-3"
                placeholder="Project Title"
                value={data.title}
                onChange={(e) => setData({ ...data, title: e.target.value })}
              />

              <textarea
                className="form-control mb-3"
                rows="4"
                placeholder="Description"
                value={data.description}
                onChange={(e) => setData({ ...data, description: e.target.value })}
              />

              <input
                type="file"
                className="form-control mb-3"
                placeholder="Document Name (optional)"
                value={data.file}
                onChange={(e) => setData({ ...data, file: e.target.value })}
              />

              <button className="btn btn-primary" onClick={submitProposal}>
                Submit Proposal
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AddProposal;
