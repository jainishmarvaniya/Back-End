import { useState, useEffect } from 'react'
import api from '../../api/axios'

const StaffManagement = () => {
  const [staffList, setStaffList] = useState([])
  const [loading, setLoading] = useState(false)
  
  const [form, setForm] = useState({
    _id: null,
    StaffID: '',
    StaffName: '',
    Email: '',
    Phone: '',
    Description: '',
    Password: ''
  })
  
  const [isEdit, setIsEdit] = useState(false)

  useEffect(() => {
    fetchStaff()
  }, [])

  const fetchStaff = async () => {
    try {
      setLoading(true)
      const res = await api.get('/staff')
      setStaffList(res.data?.data || res.data || [])
    } catch (err) {
      console.error("Error fetching staff:", err)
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
      StaffID: '',
      StaffName: '',
      Email: '',
      Phone: '',
      Description: '',
      Password: ''
    })
  }

  const handleEdit = (staff) => {
    setIsEdit(true)
    setForm({
      ...staff,
      Password: staff.Password || '' // Keep password empty or use existing if needed
    })
  }

  const handleSave = async () => {
    try {
      const payload = {
        StaffID: form.StaffID ? Number(form.StaffID) : undefined,
        StaffName: form.StaffName,
        Email: form.Email,
        Phone: form.Phone,
        Description: form.Description,
      }
      
      // Only include password if it's not empty (especially on edit)
      if (form.Password) {
        payload.Password = form.Password
      }

      if (isEdit) {
        await api.put(`/staff/id/${form._id}`, payload)
      } else {
        await api.post('/staff', payload)
      }
      
      fetchStaff()
      const modalElement = document.getElementById('staffModal');
      if (modalElement && window.bootstrap) {
        const modal = window.bootstrap.Modal.getInstance(modalElement) || new window.bootstrap.Modal(modalElement);
        if (modal) modal.hide();
      }
    } catch (err) {
      console.error("Error saving staff:", err)
      alert("Error saving staff record")
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this staff member?")) {
      try {
        await api.delete(`/staff/id/${id}`)
        fetchStaff()
      } catch (err) {
        console.error("Error deleting staff:", err)
      }
    }
  }

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-semibold">Staff Management</h4>
        <button
          className="btn btn-primary"
          data-bs-toggle="modal"
          data-bs-target="#staffModal"
          onClick={handleAdd}
        >
          <i className="bi bi-person-plus me-1"></i>
          Add Staff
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
                <th>Description</th>
                <th className="text-end pe-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="text-center py-5">Loading...</td>
                </tr>
              ) : (
                staffList.map((s, index) => (
                  <tr key={s._id}>
                    <td>{index + 1}</td>
                    <td>{s.StaffName}</td>
                    <td>{s.Email}</td>
                    <td>{s.Phone}</td>
                    <td>{s.Description || "—"}</td>
                    <td className="text-end">
                      <button
                        className="btn btn-sm btn-outline-primary me-2 rounded-3"
                        data-bs-toggle="modal"
                        data-bs-target="#staffModal"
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
              {!loading && staffList.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center text-muted py-5">
                    <i className="bi bi-inbox fs-1 d-block mb-2"></i>
                    No staff members found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      <div className="modal fade" id="staffModal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title fw-semibold">
                {isEdit ? "Edit Staff" : "Add Staff"}
              </h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">Staff ID</label>
                <input
                  type="text"
                  className="form-control text-dark bg-transparent"
                  name="StaffID"
                  value={form.StaffID}
                  onChange={handleChange}
                  placeholder="e.g. S001"
                  required
                />
              </div>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Staff Name</label>
                  <input
                    type="text"
                    className="form-control text-dark bg-transparent"
                    name="StaffName"
                    value={form.StaffName}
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
              <div className="mb-3">
                <label className="form-label">Description / Bio</label>
                <textarea
                  className="form-control text-dark bg-transparent"
                  name="Description"
                  rows="3"
                  value={form.Description}
                  onChange={handleChange}
                  placeholder="Tell something about this staff member..."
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

export default StaffManagement
