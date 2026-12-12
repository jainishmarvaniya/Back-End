function ProposalList() {
 
  const proposals = [
    {
      id: 1,
      title: "AI Based Attendance System",
      description: "Automated attendance using face recognition",
      file: "ai_attendance.pdf",
    },
    {
      id: 2,
      title: "Online Student Portal",
      description: "Web portal for students and faculty",
      file: "student_portal.docx",
    },
  ];

  return (
    <>
    
      <h5 className="text-center mb-3 mt-3">Submitted Proposals</h5>

      <div className="d-flex justify-content-center">
        <div className="w-75">
          <table className="table table-bordered shadow">
            <thead className="table-light">
              <tr>
                <th>Project Title</th>
                <th>Description</th>
                <th>Document</th>
              </tr>
            </thead>
            <tbody>
              {proposals.map((p) => (
                <tr key={p.id}>
                  <td>{p.title}</td>
                  <td>{p.description}</td>
                  <td>{p.file}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default ProposalList;

// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";

// function ProposalList() {
//   const [proposals, setProposals] = useState([]);

//   useEffect(() => {
//     const data = JSON.parse(localStorage.getItem("proposals")) || [];
//     setProposals(data);
//   }, []);

//   function deleteProposal(id) {
//     const updated = proposals.filter((p) => p.id !== id);
//     setProposals(updated);
//     localStorage.setItem("proposals", JSON.stringify(updated));
//   }

//   return (
//     <>
//       <h4 className="text-center mt-3">Project Proposals</h4>

//       <div className="text-center mb-3">
//         <Link to="/app/proposal/add" className="btn btn-success">
//           + Submit Proposal
//         </Link>
//       </div>

//       <table className="table table-bordered w-75 mx-auto shadow">
//         <thead className="table-dark">
//           <tr>
//             <th>Title</th>
//             <th>Description</th>
//             <th>File</th>
//             <th width="180">Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {proposals.map((p) => (
//             <tr key={p.id}>
//               <td>{p.title}</td>
//               <td>{p.description}</td>
//               <td>{p.file}</td>
//               <td>
//                 <Link
//                   to={`/app/proposal/edit/${p.id}`}
//                   className="btn btn-warning btn-sm me-2"
//                 >
//                   Edit
//                 </Link>
//                 <button
//                   className="btn btn-danger btn-sm"
//                   onClick={() => deleteProposal(p.id)}
//                 >
//                   Delete
//                 </button>
//               </td>
//             </tr>
//           ))}

//           {proposals.length === 0 && (
//             <tr>
//               <td colSpan="3" className="text-center">
//                 No Proposals Found
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </>
//   );
// }

// export default ProposalList;
