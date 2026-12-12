import { useState, useEffect } from 'react'
import api from '../../api/axios'

const StudentManagement = () => {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(false)
  
  const [form, setForm] = useState({
    _id: null,
    StudentID: '',
    StudentName: '',
    Email: '',
    Phone: '',
    Department: '',
    Description: '',
    Password: ''
  })
  
  const [isEdit, setIsEdit] = useState(false)

  useEffect(() => {
    fetchStudents()
  }, [])

  const fetchStudents = async () => {
    try {
      setLoading(true)
      const res = await api.get('/student')
      setStudents(res.data?.data || res.data || [])
    } catch (err) {
      console.error("Error fetching students:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleAdd = () => {
    setIsEdit(false)
    setForm({
      _id: null,
      StudentID: '',
      StudentName: '',
      Email: '',
      Phone: '',
      Department: '',
      Description: '',
      Password: ''
    })
  }

  const handleEdit = (student) => {
    setIsEdit(true)
    setForm({
      ...student,
      Password: student.Password || ''
    })
  }

  const handleSave = async () => {
    try {
      const payload = {
        StudentID: form.StudentID ? Number(form.StudentID) : undefined,
        StudentName: form.StudentName,
        Email: form.Email,
        Phone: form.Phone,
        Department: form.Department,
        Description: form.Description,
      }

      if (form.Password) {
        payload.Password = form.Password
      }

      if (isEdit) {
        await api.put(`/student/id/${form._id}`, payload)
      } else {
        await api.post('/student', payload)
      }
      
      fetchStudents()
      const modalElement = document.getElementById('studentModal');
      if (modalElement && window.bootstrap) {
        const modal = window.bootstrap.Modal.getInstance(modalElement) || new window.bootstrap.Modal(modalElement);
        if (modal) modal.hide();
      }
    } catch (err) {
      console.error("Error saving student:", err)
      alert("Error saving student record")
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      try {
        await api.delete(`/student/id/${id}`)
        fetchStudents()
      } catch (err) {
        console.error("Error deleting student:", err)
      }
    }
  }

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-semibold">Student Management</h4>
        <button
          className="btn btn-primary"
          data-bs-toggle="modal"
          data-bs-target="#studentModal"
          onClick={handleAdd}
        >
          <i className="bi bi-person-plus me-1"></i>
          Add Student
        </button>
      </div>

      <div className="card shadow-sm border-0">
        <div className="card-body p-0">
          <table className="table table-hover mb-0">
            <thead className="table-light align-middle">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Department</th>
                <th className="text-end pe-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="text-center py-5">Loading...</td>
                </tr>
              ) : (
                students.map((s, index) => (
                  <tr key={s._id}>
                    <td>{index + 1}</td>
                    <td>{s.StudentName}</td>
                    <td>{s.Email}</td>
                    <td>{s.Phone}</td>
                    <td>{s.Department}</td>
                    <td className="text-end">
                      <button
                        className="btn btn-sm btn-outline-primary me-2 rounded-3"
                        data-bs-toggle="modal"
                        data-bs-target="#studentModal"
                        onClick={() => handleEdit(s)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger rounded-3"
                        onClick={() => handleDelete(s._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
              {!loading && students.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center text-muted py-5">
                    <i className="bi bi-inbox fs-1 d-block mb-2"></i>
                    No students found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      <div className="modal fade" id="studentModal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title fw-semibold">
                {isEdit ? "Edit Student" : "Add Student"}
              </h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">Student ID</label>
                <input
                  type="text"
                  className="form-control text-dark bg-transparent"
                  name="StudentID"
                  value={form.StudentID}
                  onChange={handleChange}
                  placeholder="e.g. ST001"
                  required
                />
              </div>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Student Name</label>
                  <input
                    type="text"
                    className="form-control text-dark bg-transparent"
                    name="StudentName"
                    value={form.StudentName}
                    onChange={handleChange}
                    placeholder="Full Name"
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control text-dark bg-transparent"
                    name="Email"
                    value={form.Email}
                    onChange={handleChange}
                    placeholder="email@example.com"
                  />
                </div>
              </div>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Phone</label>
                  <input
                    type="text"
                    className="form-control text-dark bg-transparent"
                    name="Phone"
                    value={form.Phone}
                    onChange={handleChange}
                    placeholder="Phone Number"
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control text-dark bg-transparent"
                    name="Password"
                    value={form.Password}
                    onChange={handleChange}
                    placeholder={isEdit ? "Leave empty to keep current" : "Password"}
                  />
                </div>
              </div>
              <div className="row">
                 <div className="col-md-12 mb-3">
                  <label className="form-label">Department</label>
                  <select
                    className="form-select text-dark bg-transparent"
                    name="Department"
                    value={form.Department}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Department...</option>
                    <option value="Computer Engineering">Computer Engineering</option>
                    <option value="Information Technology">Information Technology</option>
                    <option value="Civil Engineering">Civil Engineering</option>
                    <option value="Electrical Engineering">Electrical Engineering</option>
                    <option value="Mechanical Engineering">Mechanical Engineering</option>
                  </select>
                </div>
              </div>
              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                  className="form-control text-dark bg-transparent"
                  name="Description"
                  rows="3"
                  value={form.Description}
                  onChange={handleChange}
                  placeholder="Additional information..."
                />
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-danger" data-bs-dismiss="modal">Cancel</button>
              <button type="button" className="btn btn-success" onClick={handleSave}>
                {isEdit ? "Update" : "Save"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StudentManagement
