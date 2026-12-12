const groups = [
  { id: 1, name: "AI Research", type: "Major", guide: "Dr. Kumar" },
  { id: 2, name: "Web Portal", type: "Mini", guide: "Prof. Sharma" },
];

function GroupList() {
  return (
    <>
      <h3 className="text-center mb-3 mt-3">Exsiting Groups</h3>
      <div className="table-responsive">
        <table className="table table-bordered shadow">
          <thead className="table-secondary">
            <tr>
              <th>Group Name</th>
              <th>Type</th>
              <th>Guide</th>
            </tr>
          </thead>
          <tbody>
            {groups.map((g) => (
              <tr key={g.id}>
                <td>{g.name}</td>
                <td>{g.type}</td>
                <td>{g.guide}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default GroupList;


// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";

// function GroupList() {
//   const [groups, setGroups] = useState([]);

//   function fetchData() {
//     const data = JSON.parse(localStorage.getItem("group")) || [];
//     setGroups(data);
//   }

//   useEffect(() => {
//     fetchData();
//   }, []);
//   function deleteGroup(id) {
//     const updated = groups.filter((g) => g.id !== id);
//     localStorage.setItem("group", JSON.stringify(updated));
//     fetchData();
//   }

//   return (
//     <>
//       <h3 className="text-center mt-3">Project Groups</h3>

//       <div className="text-center mb-3">
//         <Link to="/app/group/add" className="btn btn-success">
//           + Add Group
//         </Link>
//       </div>

//       <table className="table table-bordered w-75 mx-auto">
//         <thead>
//           <tr>
//             <th>Group</th>
//             <th>Type</th>
//             <th>Guide</th>
//             <th width="150">Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {groups.map((g) => (
//             <tr key={g.id}>
//               <td>{g.name}</td>
//               <td>{g.type}</td>
//               <td>{g.guide}</td>
//               <td>
//                 <Link
//                   to={`/app/group/edit/${g.id}`}
//                   className="btn btn-warning btn-sm me-2"
//                 >
//                   Edit
//                 </Link>
//                 <button
//                   className="btn btn-danger btn-sm"
//                   onClick={() => deleteGroup(g.id)}
//                 >
//                   Delete
//                 </button>
//               </td>
//             </tr>
//           ))}

//           {groups.length === 0 && (
//             <tr>
//               <td colSpan="4" className="text-center">
//                 No Groups Found
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </>
//   );
// }

// export default GroupList;
