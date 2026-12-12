import { useState, useEffect } from 'react'
import api from '../../api/axios'

const ProjectTypes = () => {
  const [projectTypes, setProjectTypes] = useState([])

  const [form, setForm] = useState({ _id: null, ProjectTypeName: '', Description: '' })
  const [isEdit, setIsEdit] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchProjectTypes()
  }, [])

  const fetchProjectTypes = async () => {
    try {
      setLoading(true)
      const res = await api.get('/projectType')
      setProjectTypes(res.data?.data || res.data || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleAdd = () => {
    setIsEdit(false)
    setForm({ _id: null, ProjectTypeName: '', Description: '' })
  }

  const handleEdit = type => {
    setIsEdit(true)
    setForm(type)
  }

  const handleSave = async () => {
    try {
      if (isEdit) {
        await api.put(`/projectType/id/${form._id}`, {
          ProjectTypeName: form.ProjectTypeName,
          Description: form.Description
        })
      } else {
        await api.post('/projectType', {
          ProjectTypeName: form.ProjectTypeName,
          Description: form.Description
        })
      }
      fetchProjectTypes()
      // Fix: Use data-bs-dismiss="modal" or trigger close manually if needed
      // But adding a check to ensure bootstrap is available or use a more robust way
      const modalElement = document.getElementById('projectTypeModal');
      if (modalElement && window.bootstrap) {
        const modal = window.bootstrap.Modal.getInstance(modalElement) || new window.bootstrap.Modal(modalElement);
        if (modal) modal.hide();
      }
    } catch (err) {
      console.error(err)
      alert('Error saving project type')
    }
  }

  const handleDelete = async id => {
    if (window.confirm('Are you sure you want to delete this project type?')) {
      try {
        await api.delete(`/projectType/id/${id}`)
        fetchProjectTypes()
      } catch (err) {
        console.error(err)
        alert('Error deleting project type')
      }
    }
  }

  return (
    <div className='container-fluid'>
      <div className='d-flex justify-content-between align-items-center mb-4'>
        <h4 className='fw-semibold'>Project Type Management</h4>
        <button
          className='btn btn-primary'
          data-bs-toggle='modal'
          data-bs-target='#projectTypeModal'
          onClick={handleAdd}
        >
          <i className='bi bi-plus-lg me-1'></i>
          Add Project Type
        </button>
      </div>

      <div className='card shadow-sm border-0'>
        <div className='card-body p-0'>
          <table className='table table-hover mb-0'>
            <thead className='table-light align-middle'>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Description</th>
                <th className='text-end pe-3'>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan='4' className='text-center py-5'>Loading...</td>
                </tr>
              ) : (
                projectTypes.map((type, index) => (
                  <tr key={type._id}>
                    <td>{index + 1}</td>
                    <td>{type.ProjectTypeName}</td>
                    <td>{type.Description}</td>
                    <td className='text-end'>
                      <button
                        className='btn btn-sm btn-outline-primary me-2 rounded-3'
                        data-bs-toggle='modal'
                        data-bs-target='#projectTypeModal'
                        onClick={() => handleEdit(type)}
                      >
                        Edit
                      </button>
                      <button
                        className='btn btn-sm btn-outline-danger rounded-3'
                        onClick={() => handleDelete(type._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}

              {projectTypes.length === 0 && (
                <tr>
                  <td colSpan='4' className='text-center text-muted py-5'>
                    <i className='bi bi-inbox fs-1 d-block mb-2'></i>
                    No project types found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      <div
        className='modal fade'
        id='projectTypeModal'
        tabIndex='-1'
        aria-hidden='true'
      >
        <div className='modal-dialog'>
          <div className='modal-content'>
            <div className='modal-header'>
              <h5 className='modal-title fw-semibold'>
                {isEdit ? 'Edit Project Type' : 'Add Project Type'}
              </h5>
              <button
                type='button'
                className='btn-close'
                data-bs-dismiss='modal'
              ></button>
            </div>

            <div className='modal-body'>
              <div className='mb-3'>
                <label className='form-label'>Project Type Name</label>
                <input
                  type='text'
                  className='form-control text-dark bg-transparent'
                  name='ProjectTypeName'
                  value={form.ProjectTypeName || ''}
                  onChange={handleChange}
                  placeholder='e.g. Web Development'
                />
              </div>

              <div className='mb-3'>
                <label className='form-label'>Description</label>
                <textarea
                  className='form-control text-dark bg-transparent'
                  name='Description'
                  rows='3'
                  value={form.Description}
                  onChange={handleChange}
                  placeholder='Brief description...'
                />
              </div>
            </div>

            <div className='modal-footer'>
              <button
                type='button'
                className='btn btn-danger'
                data-bs-dismiss='modal'
              >
                Cancel
              </button>
              <button
                type='button'
                className='btn btn-success'
                data-bs-dismiss='modal'
                onClick={handleSave}
              >
                {isEdit ? 'Update' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectTypes
