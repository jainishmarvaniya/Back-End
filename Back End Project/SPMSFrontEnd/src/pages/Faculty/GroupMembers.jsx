import { useState, useEffect } from 'react'
import api from '../../api/axios'

const FacultyGroupMembers = () => {
  const [members, setMembers] = useState([])
  const [groups, setGroups] = useState([])
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({
    _id: null,
    ProjectGroupID: '',
    StudentID: '',
    IsGroupLeader: 0,
    StudentCGPA: '',
    Description: '',
    ProjectTitle: ''
  })

  const [isEdit, setIsEdit] = useState(false)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      const [memRes, groupRes, stuRes] = await Promise.all([
        api.get('/projectgroupmember'),
        api.get('/projectgroup'),
        api.get('/student')
      ])
      setMembers(memRes.data?.data || memRes.data || [])
      setGroups(groupRes.data?.data || groupRes.data || [])
      setStudents(stuRes.data?.data || stuRes.data || [])
    } catch (err) {
      console.error('Error fetching group members data:', err)
    } finally {
      setLoading(false)
    }
  }

  const getId = (item) => {
    if (!item) return null
    if (typeof item === 'string' || typeof item === 'number') return String(item)
    return String(item._id || item)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    const finalValue = name === 'IsGroupLeader' ? parseInt(value) : value

    if (name === 'ProjectGroupID') {
      const selectedGroup = groups.find(g => getId(g._id) === value || getId(g.ProjectGroupID) === value)
      setForm(prev => ({
        ...prev,
        [name]: finalValue,
        ProjectTitle: selectedGroup ? (selectedGroup.ProjectTitle || '') : prev.ProjectTitle
      }))
    } else if (name === 'ProjectTitle') {
      const selectedGroup = groups.find(g => g.ProjectTitle === value)
      setForm(prev => ({
        ...prev,
        [name]: value,
        ProjectGroupID: selectedGroup ? getId(selectedGroup._id) : prev.ProjectGroupID
      }))
    } else {
      setForm(prev => ({ ...prev, [name]: finalValue }))
    }
  }

  const handleAdd = () => {
    setIsEdit(false)
    setForm({
      _id: null,
      ProjectGroupID: '',
      StudentID: '',
      IsGroupLeader: 0,
      StudentCGPA: '',
      Description: '',
      ProjectTitle: ''
    })
  }

  const handleEdit = (member) => {
    setIsEdit(true)
    const groupId = getId(member.ProjectGroupID)
    const group = groups.find(g => getId(g._id) === groupId || getId(g.ProjectGroupID) === groupId)

    setForm({
      ...member,
      ProjectGroupID: member.ProjectGroupID?.ProjectGroupID || member.ProjectGroupID,
      StudentID: member.StudentID?.StudentID || member.StudentID,
      ProjectTitle: group ? (group.ProjectTitle || '') : ''
    })
  }

  const handleSave = async () => {
    try {
      const payload = {
        ProjectGroupID: form.ProjectGroupID,
        StudentID: form.StudentID,
        IsGroupLeader: Number(form.IsGroupLeader),
        StudentCGPA: form.StudentCGPA ? Number(form.StudentCGPA) : undefined,
        Description: form.Description
      }

      if (isEdit) {
        await api.put(`/projectgroupmember/id/${form._id}`, payload)
      } else {
        await api.post('/projectgroupmember', payload)
      }

      // If ProjectTitle was changed, update the ProjectGroup as well
      if (form.ProjectGroupID && form.ProjectTitle) {
        const group = groups.find(g => getId(g._id) === form.ProjectGroupID || getId(g.ProjectGroupID) === form.ProjectGroupID)
        if (group && group.ProjectTitle !== form.ProjectTitle) {
          await api.put(`/projectgroup/id/${group._id}`, {
            ProjectTitle: form.ProjectTitle,
            ProjectGroupName: group.ProjectGroupName,
            ProjectTypeID: group.ProjectTypeID?._id || group.ProjectTypeID,
            GuideStaffName: group.GuideStaffName,
            Approve: group.Approve
          })
        }
      }

      fetchData()
      const modalElement = document.getElementById('facultyMemberModal')
      if (modalElement && window.bootstrap) {
        const modal = window.bootstrap.Modal.getInstance(modalElement) || new window.bootstrap.Modal(modalElement)
        if (modal) modal.hide()
      }
    } catch (err) {
      console.error('Error saving member:', err)
      alert('Error saving group member')
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to remove this student from the group?')) {
      try {
        await api.delete(`/projectgroupmember/id/${id}`)
        fetchData()
      } catch (err) {
        console.error('Error deleting member:', err)
      }
    }
  }

  const getGroupName = (groupId) => {
    if (!groupId) return 'N/A'
    const targetId = getId(groupId)
    const group = groups.find(g => getId(g._id) === targetId || getId(g.ProjectGroupID) === targetId)
    return group ? group.ProjectGroupName : 'Unknown'
  }

  const getProjectTitle = (groupId) => {
    if (!groupId) return '—'
    const targetId = getId(groupId)
    const group = groups.find(g => getId(g._id) === targetId || getId(g.ProjectGroupID) === targetId)
    return group ? (group.ProjectTitle || '—') : '—'
  }

  const getStudentName = (studentId) => {
    if (!studentId) return 'N/A'
    const targetId = getId(studentId)
    const student = students.find(s => getId(s._id) === targetId || getId(s.StudentID) === targetId)
    return student ? student.StudentName : 'Unknown'
  }

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-semibold">Project Assignments</h4>
        <button
          className="btn btn-primary"
          data-bs-toggle="modal"
          data-bs-target="#facultyMemberModal"
          onClick={handleAdd}
        >
          <i className="bi bi-plus-lg me-1"></i>
          Assign Student to Project
        </button>
      </div>

      <div className="card shadow-sm border-0">
        <div className="card-body p-0">
          <table className="table table-hover mb-0">
            <thead className="table-light align-middle">
              <tr>
                <th>#</th>
                <th>Student</th>
                <th>Group</th>
                <th>Project</th>
                <th>Role</th>
                <th>CGPA</th>
                <th className="text-end pe-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="text-center py-5">Loading...</td>
                </tr>
              ) : (
                members.map((m, index) => (
                  <tr key={m._id}>
                    <td>{index + 1}</td>
                    <td>{getStudentName(m.StudentID)}</td>
                    <td>{getGroupName(m.ProjectGroupID)}</td>
                    <td>{getProjectTitle(m.ProjectGroupID)}</td>
                    <td>
                      {m.IsGroupLeader === 1 ? (
                        <span className="badge bg-info">Leader</span>
                      ) : (
                        <span className="badge bg-light text-dark border">Member</span>
                      )}
                    </td>
                    <td>{m.StudentCGPA || '—'}</td>
                    <td className="text-end">
                      <button
                        className="btn btn-sm btn-outline-primary me-2 rounded-3"
                        data-bs-toggle="modal"
                        data-bs-target="#facultyMemberModal"
                        onClick={() => handleEdit(m)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger rounded-3"
                        onClick={() => handleDelete(m._id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))
              )}
              {!loading && members.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center text-muted py-5">
                    <i className="bi bi-people fs-1 d-block mb-2"></i>
                    No project assignments found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      <div className="modal fade" id="facultyMemberModal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title fw-semibold">
                {isEdit ? 'Edit Assignment' : 'Assign Student to Project'}
              </h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">

              <div className="mb-3">
                <label className="form-label">Student</label>
                <select
                  className="form-select text-dark bg-transparent"
                  name="StudentID"
                  value={form.StudentID}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Student...</option>
                  {students.map(s => (
                    <option key={s._id} value={s._id}>{s.StudentName}</option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Project</label>
                <select
                  className="form-select text-dark bg-transparent"
                  name="ProjectTitle"
                  value={form.ProjectTitle}
                  onChange={handleChange}
                >
                  <option value="">Select Project...</option>
                  {groups.filter(g => g.ProjectTitle).map(g => (
                    <option key={getId(g._id)} value={g.ProjectTitle}>
                      {g.ProjectTitle}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Project Group</label>
                <select
                  className="form-select text-dark bg-transparent"
                  name="ProjectGroupID"
                  value={form.ProjectGroupID}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Group...</option>
                  {groups.map(g => (
                    <option key={g._id} value={g._id}>{g.ProjectGroupName}</option>
                  ))}
                </select>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Role</label>
                  <select
                    className="form-select text-dark bg-transparent"
                    name="IsGroupLeader"
                    value={form.IsGroupLeader}
                    onChange={handleChange}
                  >
                    <option value={0}>Member</option>
                    <option value={1}>Group Leader</option>
                  </select>
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Student CGPA</label>
                  <input
                    type="number"
                    step="0.01"
                    className="form-control text-dark bg-transparent"
                    name="StudentCGPA"
                    value={form.StudentCGPA}
                    onChange={handleChange}
                    placeholder="e.g. 8.5"
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Notes</label>
                <textarea
                  className="form-control text-dark bg-transparent"
                  name="Description"
                  rows="2"
                  value={form.Description}
                  onChange={handleChange}
                  placeholder="Additional notes..."
                />
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
              <button type="button" className="btn btn-primary" onClick={handleSave}>
                {isEdit ? 'Update Assignment' : 'Save Assignment'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FacultyGroupMembers
