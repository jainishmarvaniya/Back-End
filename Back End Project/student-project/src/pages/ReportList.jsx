function ReportList() {

  const projects = [
    {
      id: 1,
      project: "AI Attendance System",
      type: "Major",
      guide: "Dr. Kumar",
      members: "Amit, Neha, Ravi",
      attendance: "85%",
      marks: 78,
      progress: "In Progress",
    },
    {
      id: 2,
      project: "Web Portal",
      type: "Mini",
      guide: "Prof. Mehta",
      members: "Rahul, Priya",
      attendance: "90%",
      marks: 85,
      progress: "Completed",
    },
  ];


  return (
    <>
    <div className="container mt-4">
      <h3 className="text-center mb-3 mt-3">Reports List</h3>
      <table className="table table-bordered table-hover text-center">
        <thead className="table-light">
          <tr>
            <th>Project</th>
            <th>Type</th>
            <th>Guide</th>
            <th>Members</th>
            <th>Attendance</th>
            <th>Marks</th>
            <th>Progress</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((p) => (
            <tr key={p.id}>
              <td>{p.project}</td>
              <td>{p.type}</td>
              <td>{p.guide}</td>
              <td>{p.members}</td>
              <td>{p.attendance}</td>
              <td>{p.marks}</td>
              <td>{p.progress}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  </>
  );
}

export default ReportList;
