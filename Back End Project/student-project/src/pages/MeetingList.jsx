function MeetingList() {

  const meetings = [
    { id: 1, date: "2025-10-10", time: "10:00 AM", agenda: "Project Review" },
    { id: 2, date: "2025-10-15", time: "02:00 PM", agenda: "Design Discussion" },
  ];

  return (
    <>
           
      <h5 className="text-center mb-3 mt-3">Scheduled Meetings</h5>

      <div className="table-responsive">
        <table className="table table-bordered shadow">
          <thead className="table-light">
            <tr>
              <th>Date</th>
              <th>Time</th>
              <th>Agenda</th>
            </tr>
          </thead>
          <tbody>
            {meetings.map((m) => (
              <tr key={m.id}>
                <td>{m.date}</td>
                <td>{m.time}</td>
                <td>{m.agenda}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default MeetingList;


// import { Link } from "react-router-dom";
// import { useEffect, useState } from "react";

// function MeetingList() {
//   const [meetings, setMeetings] = useState([]);

//   useEffect(() => {
//     const data = JSON.parse(localStorage.getItem("meetings")) || [
//       { id: 1, date: "2025-10-10", time: "10:00", agenda: "Project Review" },
//       { id: 2, date: "2025-10-15", time: "14:00", agenda: "Design Discussion" },
//     ];
//     setMeetings(data);
//     localStorage.setItem("meetings", JSON.stringify(data));
//   }, []);

//   function deleteMeeting(id) {
//     const updated = meetings.filter((m) => m.id !== id);
//     setMeetings(updated);
//     localStorage.setItem("meetings", JSON.stringify(updated));
//   }

//   return (
//     <>
//       <h4 className="text-center mt-3">Meeting Management</h4>

//       <div className="text-center mb-3">
//         <Link to="/app/meeting/add" className="btn btn-success">
//           + Schedule Meeting
//         </Link>
//       </div>

//       <table className="table table-bordered w-75 mx-auto shadow">
//         <thead className="table-dark">
//           <tr>
//             <th>Date</th>
//             <th>Time</th>
//             <th>Agenda</th>
//             <th width="180">Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {meetings.map((m) => (
//             <tr key={m.id}>
//               <td>{m.date}</td>
//               <td>{m.time}</td>
//               <td>{m.agenda}</td>
//               <td>
//                 <Link
//                   to={`/app/meeting/edit/${m.id}`}
//                   className="btn btn-warning btn-sm me-2"
//                 >
//                   Edit
//                 </Link>
//                 <button
//                   className="btn btn-danger btn-sm"
//                   onClick={() => deleteMeeting(m.id)}
//                 >
//                   Delete
//                 </button>
//               </td>
//             </tr>
//           ))}

//           {meetings.length === 0 && (
//             <tr>
//               <td colSpan="4" className="text-center">
//                 No Meetings Found
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </>
//   );
// }

// export default MeetingList;
