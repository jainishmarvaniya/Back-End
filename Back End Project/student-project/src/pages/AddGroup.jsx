import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddGroup() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    name: "",
    type: "Major",
    guide: "",
  });

  function addGroup() {
    const oldData = JSON.parse(localStorage.getItem("group")) || [];

    const newGroup = {
      ...data,
      id: Date.now(),
    };

    localStorage.setItem("group", JSON.stringify([...oldData, newGroup]));
    navigate("/app/group");
  }

  return (
    <>
      <h3 className="text-center mt-3">Add Group</h3>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-6 col-lg-4">
            <label>Group Name</label>
            <input
              className="form-control mb-2"
              value={data.name}
              onChange={(e) => setData({ ...data, name: e.target.value })}
            />

            <label>Project Type</label>
            <select
              className="form-select mb-2"
              value={data.type}
              onChange={(e) => setData({ ...data, type: e.target.value })}
            >
              <option>Major</option>
              <option>Mini</option>
              <option>Research</option>
            </select>

            <label>Guide</label>
            <input
              className="form-control mb-3"
              value={data.guide}
              onChange={(e) => setData({ ...data, guide: e.target.value })}
            />

            <button className="btn btn-primary" onClick={addGroup}>
              Add Group
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default AddGroup;
