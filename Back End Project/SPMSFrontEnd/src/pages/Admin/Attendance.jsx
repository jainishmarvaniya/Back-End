import { useState, useEffect } from 'react'
import api from '../../api/axios'

const AdminAttendance = () => {
  const [activeTab, setActiveTab] = useState('fill')
  const [meetings, setMeetings] = useState([])
  const [selectedMeeting, setSelectedMeeting] = useState(null)
  const [facultyMembers, setFacultyMembers] = useState([])
  const [attendanceRecords, setAttendanceRecords] = useState([])
  
  const [loading, setLoading] = useState(false)
  const [markingLoading, setMarkingLoading] = useState(false)
  const [historyRecords, setHistoryRecords] = useState([])

  useEffect(() => {
    fetchInitialData()
  }, [])

  const getId = (obj) => {
    if (!obj) return null
    return typeof obj === 'object' ? obj._id : obj
  }

  const fetchInitialData = async () => {
    try {
      setLoading(true)
      const [meetRes, historyRes] = await Promise.all([
        api.get('/projectmeeting'),
        api.get('/projectmeetingattendance')
      ])
      setMeetings(meetRes.data?.data || meetRes.data || [])
      setHistoryRecords(historyRes.data?.data || historyRes.data || [])
    } catch (err) {
      console.error('Error fetching initial data:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleSelectMeeting = async (meeting) => {
    setSelectedMeeting(meeting)
    setMarkingLoading(true)
    try {
      const [staffRes, attendanceRes] = await Promise.all([
        api.get('/staff'), 
        api.get('/projectmeetingattendance')
      ])

      setFacultyMembers(staffRes.data?.data || staffRes.data || [])
      const allAttendance = attendanceRes.data?.data || attendanceRes.data || []
      
      // Filter attendance records specifically for this meeting
      setAttendanceRecords(allAttendance.filter(a => getId(a.ProjectMeetingID) === meeting._id))
    } catch (err) {
      console.error('Error loading meeting details:', err)
    } finally {
      setMarkingLoading(false)
    }
  }

  const toggleAttendance = async (staff) => {
    const staffId = getId(staff)
    
    // Find if a record already exists for this staff in this meeting
    // Note: We check StudentID because the backend uses that field for the reference
    const existing = attendanceRecords.find(a => getId(a.StudentID) === staffId)

    try {
      let res
      if (existing) {
        // UPDATE existing record
        res = await api.put(`/projectmeetingattendance/id/${existing._id}`, {
          IsPresent: !existing.IsPresent
        })
      } else {
        // CREATE new record
        // We map the Faculty's ID to 'StudentID' to satisfy backend requirements
        res = await api.post('/projectmeetingattendance', {
          ProjectMeetingID: selectedMeeting._id,
          StudentID: staffId, 
          IsPresent: true
        })
      }

      const updated = res.data?.data || res.data
      
      if (existing) {
        setAttendanceRecords(prev => prev.map(a => (a._id === existing._id ? updated : a)))
      } else {
        setAttendanceRecords(prev => [...prev, updated])
      }
      
      // Refresh History Tab
      const historyRes = await api.get('/projectmeetingattendance')
      setHistoryRecords(historyRes.data?.data || historyRes.data || [])
    } catch (err) {
      console.error('Backend Error:', err.response?.data)
      alert(`Error: ${err.response?.data?.message || "Check fields"}`)
    }
  }

  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold mb-0">Attendance Management</h4>
          <p className="text-muted small">Record presence for Faculty/Staff members</p>
        </div>
        <div className="btn-group bg-white shadow-sm p-1 rounded-3">
          <button className={`btn btn-sm px-4 ${activeTab === 'fill' ? 'btn-primary shadow-sm' : 'btn-light'}`} onClick={() => setActiveTab('fill')}>Fill Attendance</button>
          <button className={`btn btn-sm px-4 ${activeTab === 'manage' ? 'btn-primary shadow-sm' : 'btn-light'}`} onClick={() => setActiveTab('manage')}>History</button>
        </div>
      </div>

      {activeTab === 'fill' ? (
        <div className="row g-4">
          {/* Meetings List */}
          <div className="col-md-5">
            <div className="card shadow-sm border-0 rounded-4 overflow-hidden">
              <div className="card-header bg-white py-3 border-bottom">
                <h6 className="mb-0 fw-bold">Meetings</h6>
              </div>
              <div className="list-group list-group-flush" style={{ maxHeight: '600px', overflowY: 'auto' }}>
                {loading ? <div className="p-4 text-center">Loading...</div> : meetings.map(m => (
                  <button 
                    key={m._id} 
                    className={`list-group-item list-group-item-action border-0 py-3 px-4 ${selectedMeeting?._id === m._id ? 'bg-primary bg-opacity-10 text-primary border-start border-primary border-4 fw-bold' : ''}`}
                    onClick={() => handleSelectMeeting(m)}
                  >
                    <div>{m.MeetingPurpose}</div>
                    <small className="text-muted">Organized by: {m.GuideStaffID?.StaffName || 'Admin'}</small>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Faculty Marking List */}
          <div className="col-md-7">
            <div className="card shadow-sm border-0 rounded-4 overflow-hidden">
              <div className="card-header bg-white py-3">
                <h6 className="mb-0 fw-bold">Faculty Sheet</h6>
              </div>
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th className="ps-4">Faculty</th>
                      <th className="text-center">Status</th>
                      <th className="text-end pe-4">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {!selectedMeeting ? (
                      <tr><td colSpan="3" className="text-center py-5 text-muted">Select a meeting from the left to begin</td></tr>
                    ) : markingLoading ? (
                      <tr><td colSpan="3" className="text-center py-5">Fetching staff data...</td></tr>
                    ) : (
                      facultyMembers.map(staff => {
                        const sId = getId(staff)
                        const record = attendanceRecords.find(a => getId(a.StudentID) === sId)
                        const isPresent = record ? record.IsPresent : false
                        return (
                          <tr key={sId}>
                            <td className="ps-4">
                              <div className="fw-bold">{staff.StaffName}</div>
                              <small className="text-muted">{staff.Designation || 'Faculty'}</small>
                            </td>
                            <td className="text-center">
                              <span className={`badge rounded-pill px-3 ${isPresent ? 'bg-success' : 'bg-danger bg-opacity-10 text-danger border border-danger border-opacity-25'}`}>
                                {isPresent ? 'Present' : 'Absent'}
                              </span>
                            </td>
                            <td className="text-end pe-4">
                              <button 
                                className={`btn btn-sm rounded-pill px-3 ${isPresent ? 'btn-outline-danger' : 'btn-primary shadow-sm'}`}
                                onClick={() => toggleAttendance(staff)}
                              >
                                {isPresent ? 'Mark Absent' : 'Mark Present'}
                              </button>
                            </td>
                          </tr>
                        )
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* History Table */
        <div className="card shadow-sm border-0 rounded-4 overflow-hidden">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th className="ps-4">Date</th>
                <th>Meeting</th>
                <th>Faculty</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {historyRecords.map(a => (
                <tr key={a._id}>
                  <td className="ps-4">{new Date(a.Created || a.updatedAt).toLocaleDateString()}</td>
                  <td>{a.ProjectMeetingID?.MeetingPurpose || 'Project Meeting'}</td>
                  <td>{a.StudentID?.StaffName || a.StudentID?.StudentName || 'Unknown'}</td>
                  <td>
                    <span className={`badge rounded-pill px-3 ${a.IsPresent ? 'bg-success' : 'bg-danger'}`}>
                      {a.IsPresent ? 'Present' : 'Absent'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default AdminAttendance