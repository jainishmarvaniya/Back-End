import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";

function EditGroup() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState({
    name: "",
    type: "Major",
    guide: "",
  });

  useEffect(() => {
    const groups = JSON.parse(localStorage.getItem("group")) || [];
    const group = groups.find((g) => g.id === Number(id));
    if (group) setData(group);
  }, [id]);

  function updateGroup() {
    const groups = JSON.parse(localStorage.getItem("group")) || [];

    const updated = groups.map((g) =>
      g.id === Number(id) ? data : g
    );

    localStorage.setItem("group", JSON.stringify(updated));
    navigate("/app/group");
  }

  return (
    <>
      <h3 className="text-center mt-3">Edit Group</h3>

      <div className="w-50 mx-auto">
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

        <button className="btn btn-primary me-2" onClick={updateGroup}>
          Update
        </button>

        <Link to="/app/group">
          <button className="btn btn-secondary">Back</button>
        </Link>
      </div>
    </>
  );
}

export default EditGroup;
