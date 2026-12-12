import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";

const Register = () => {

  const navigate = useNavigate();

  const [role, setRole] = useState("student");

  // Student states
  const [studentID, setStudentID] = useState("");
  const [studentName, setStudentName] = useState("");
  const [studentPhone, setStudentPhone] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [studentDepartment, setStudentDepartment] = useState("");
  const [studentDescription, setStudentDescription] = useState("");
  const [studentPassword, setStudentPassword] = useState("");

  // Staff states
  const [staffID, setStaffID] = useState("");
  const [staffName, setStaffName] = useState("");
  const [staffPhone, setStaffPhone] = useState("");
  const [staffEmail, setStaffEmail] = useState("");
  const [staffDescription, setStaffDescription] = useState("");
  const [staffPassword, setStaffPassword] = useState("");

  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleRegister = async (e) => {

    e.preventDefault();

    try {

      let endpoint = "";
      let payload = {};

      if (role === "student") {

        endpoint = "student/register";

        payload = {
          StudentID: studentID,
          StudentName: studentName,
          Phone: studentPhone,
          Email: studentEmail,
          Department: studentDepartment,
          Description: studentDescription,
          Password: studentPassword,
          Created: new Date(),
          Modified: new Date()
        };

      } else {

        endpoint = "/staff/register";

        payload = {
          StaffID: staffID,
          StaffName: staffName,
          Phone: staffPhone,
          Email: staffEmail,
          Description: staffDescription,
          Password: staffPassword,
          Created: new Date(),
          Modified: new Date()
        };

      }

      const response = await api.post(endpoint, payload);

      setSuccessMsg(response.data.message || "Registration Successful");

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (error) {

      setErrorMsg(
        error.response?.data?.message || "Registration Failed"
      );

    }
  };

  return (
    <div className="container mt-5 fade-in-up" style={{maxWidth:'600px'}}>

      <div className="row justify-content-center">

        <div className="col-md-12" style={{maxWidth:'600px'}}>

          <div className="card p-4">

            <h3 className="text-center mb-4">Register</h3>

            {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}
            {successMsg && <div className="alert alert-success">{successMsg}</div>}

            <form onSubmit={handleRegister} className="fade-in-up" style={{width:'300px'}}>

              <div className="mb-3">
                <label>Role</label>
                <select
                  className="form-control"
                  value={role}
                  onChange={(e)=>setRole(e.target.value)}
                >
                  <option value="student">Student</option>
                  <option value="staff">Staff</option>
                </select>
              </div>

              {role === "student" && (
                <>
                  <input
                    type="number"
                    className="form-control mb-2"
                    placeholder="Student ID"
                    value={studentID}
                    onChange={(e)=>setStudentID(e.target.value)}
                  />

                  <input
                    type="text"
                    className="form-control mb-2"
                    placeholder="Student Name"
                    value={studentName}
                    onChange={(e)=>setStudentName(e.target.value)}
                  />

                  <input
                    type="text"
                    className="form-control mb-2"
                    placeholder="Phone"
                    value={studentPhone}
                    onChange={(e)=>setStudentPhone(e.target.value)}
                  />

                  <input
                    type="email"
                    className="form-control mb-2"
                    placeholder="Email"
                    value={studentEmail}
                    onChange={(e)=>setStudentEmail(e.target.value)}
                  />

                  <input
                    type="text"
                    className="form-control mb-2"
                    placeholder="Department"
                    value={studentDepartment}
                    onChange={(e)=>setStudentDepartment(e.target.value)}
                  />

                  <textarea
                    className="form-control mb-2"
                    placeholder="Description"
                    value={studentDescription}
                    onChange={(e)=>setStudentDescription(e.target.value)}
                  />

                  <input
                    type="password"
                    className="form-control mb-2"
                    placeholder="Password"
                    value={studentPassword}
                    onChange={(e)=>setStudentPassword(e.target.value)}
                  />
                </>
              )}

              {role === "staff" && (
                <>
                  <input
                    type="text"
                    className="form-control mb-2"
                    placeholder="Staff ID"
                    value={staffID}
                    onChange={(e)=>setStaffID(e.target.value)}
                  />
                  <input
                    type="text"
                    className="form-control mb-2"
                    placeholder="Staff Name"
                    value={staffName}
                    onChange={(e)=>setStaffName(e.target.value)}
                  />

                  <input
                    type="text"
                    className="form-control mb-2"
                    placeholder="Phone"
                    value={staffPhone}
                    onChange={(e)=>setStaffPhone(e.target.value)}
                  />

                  <input
                    type="email"
                    className="form-control mb-2"
                    placeholder="Email"
                    value={staffEmail}
                    onChange={(e)=>setStaffEmail(e.target.value)}
                  />


                  <textarea
                    className="form-control mb-2"
                    placeholder="Description"
                    value={staffDescription}
                    onChange={(e)=>setStaffDescription(e.target.value)}
                  />

                  <input
                    type="password"
                    className="form-control mb-2"
                    placeholder="Password"
                    value={staffPassword}
                    onChange={(e)=>setStaffPassword(e.target.value)}
                  />
                </>
              )}

              <button className="btn btn-primary w-100 mt-3">
                Register
              </button>

            </form>

            <div className="text-center mt-3">
              Already have account? <Link to="/login">Login</Link>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Register;

