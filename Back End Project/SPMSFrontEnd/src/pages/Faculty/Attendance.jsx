import { useState, useEffect } from 'react'
import api from '../../api/axios'

const FacultyAttendance = () => {
  const [activeTab, setActiveTab] = useState('fill')
  const [meetings, setMeetings] = useState([])
  const [selectedMeeting, setSelectedMeeting] = useState(null)
  const [groupMembers, setGroupMembers] = useState([]) 
  const [attendanceRecords, setAttendanceRecords] = useState([]) 
  const [historyRecords, setHistoryRecords] = useState([])
  
  const [loading, setLoading] = useState(false)
  const [markingLoading, setMarkingLoading] = useState(false)
  const [savingAll, setSavingAll] = useState(false)

  useEffect(() => {
    fetchInitialData()
  }, [])

  // HELPER: Safely get ID from string or object
  const getId = (obj) => {
    if (!obj) return null;
    return typeof obj === 'object' ? obj._id : obj;
  }

  // HELPER: Safely get Student Name
  const getStudentName = (studentObj) => {
    if (!studentObj) return "Unknown Student";
    return studentObj.StudentName || "N/A";
  }

  // HELPER: Safely get Roll Number
  const getRollNo = (studentObj) => {
    if (!studentObj) return "N/A";
    return studentObj.StudentID || "N/A"; // This refers to the 'Roll Number' field in your DB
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
      console.error("Error fetching data:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleSelectMeeting = async (meeting) => {
    setSelectedMeeting(meeting)
    setMarkingLoading(true)
    try {
      const meetingGroupId = getId(meeting.ProjectGroupID);
      
      // Fetch members and attendance simultaneously
      const [membersRes, attendanceRes] = await Promise.all([
        api.get(`/projectgroupmember`),
        api.get('/projectmeetingattendance')
      ])

      const allMembers = membersRes.data?.data || membersRes.data || []
      const allAttendance = attendanceRes.data?.data || attendanceRes.data || []

      // Filter members for this group
      const filteredMembers = allMembers.filter(m => getId(m.ProjectGroupID) === meetingGroupId)
      setGroupMembers(filteredMembers)

      // Filter attendance for this meeting
      const currentMeetingAttendance = allAttendance.filter(a => getId(a.ProjectMeetingID) === meeting._id)
      setAttendanceRecords(currentMeetingAttendance)
    } catch (err) {
      console.error("Error loading group details:", err)
    } finally {
      setMarkingLoading(false)
    }
  }

  const toggleAttendance = async (studentId) => {
    const existing = attendanceRecords.find(a => getId(a.StudentID) === studentId)

    try {
      if (existing) {
        const res = await api.put(`/projectmeetingattendance/id/${existing._id}`, {
          IsPresent: !existing.IsPresent
        })
        const updated = res.data?.data || res.data
        setAttendanceRecords(prev => prev.map(a => a._id === existing._id ? updated : a))
      } else {
        const res = await api.post('/projectmeetingattendance', {
          ProjectMeetingID: selectedMeeting._id,
          StudentID: studentId,
          IsPresent: true
        })
        const saved = res.data?.data || res.data
        setAttendanceRecords(prev => [...prev, saved])
      }
      // Refresh history records
      const historyRes = await api.get('/projectmeetingattendance')
      setHistoryRecords(historyRes.data?.data || historyRes.data || [])
    } catch (err) {
      alert("Failed to update attendance")
    }
  }

  const handleMarkAllPresent = async () => {
    setSavingAll(true)
    try {
      for (const member of groupMembers) {
        const sId = getId(member.StudentID)
        const record = attendanceRecords.find(a => getId(a.StudentID) === sId)
        if (!record || !record.IsPresent) {
          await toggleAttendance(sId)
        }
      }
    } finally {
      setSavingAll(false)
    }
  }

  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold">Attendance Management</h4>
        <div className="btn-group bg-white shadow-sm p-1 rounded-3">
          <button className={`btn btn-sm px-4 ${activeTab === 'fill' ? 'btn-primary' : 'btn-light'}`} onClick={() => setActiveTab('fill')}>Fill Attendance</button>
          <button className={`btn btn-sm px-4 ${activeTab === 'manage' ? 'btn-primary' : 'btn-light'}`} onClick={() => setActiveTab('manage')}>History</button>
        </div>
      </div>

      {activeTab === 'fill' ? (
        <div className="row">
          {/* Left: Meetings */}
          <div className="col-md-4">
            <div className="card border-0 shadow-sm rounded-4">
              <div className="card-header bg-white fw-bold">Active Meetings</div>
              <div className="list-group list-group-flush" style={{maxHeight: '500px', overflowY: 'auto'}}>
                {loading ? <div className="p-3">Loading...</div> : meetings.map(m => (
                  <button 
                    key={m._id} 
                    className={`list-group-item list-group-item-action ${selectedMeeting?._id === m._id ? 'bg-primary bg-opacity-10 text-primary border-start border-primary border-4' : ''}`}
                    onClick={() => handleSelectMeeting(m)}
                  >
                    <div className="fw-bold">{m.MeetingPurpose}</div>
                    <small className="text-muted">{new Date(m.MeetingDateTime).toLocaleDateString()}</small>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Students */}
          <div className="col-md-8">
            <div className="card border-0 shadow-sm rounded-4">
              <div className="card-header bg-white d-flex justify-content-between align-items-center">
                <h6 className="mb-0 fw-bold">Attendance Sheet</h6>
                {selectedMeeting && (
                  <button className="btn btn-sm btn-success" onClick={handleMarkAllPresent} disabled={savingAll}>Mark All Present</button>
                )}
              </div>
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th className="ps-4">Student Info</th>
                      <th className="text-center">Status</th>
                      <th className="text-end pe-4">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {!selectedMeeting ? (
                      <tr><td colSpan="3" className="text-center py-5 text-muted">Select a meeting to view students</td></tr>
                    ) : markingLoading ? (
                      <tr><td colSpan="3" className="text-center py-5">Fetching Students...</td></tr>
                    ) : groupMembers.length === 0 ? (
                      <tr><td colSpan="3" className="text-center py-5">No students in this group</td></tr>
                    ) : groupMembers.map(m => {
                        const sId = getId(m.StudentID);
                        const record = attendanceRecords.find(a => getId(a.StudentID) === sId);
                        const isPresent = record ? record.IsPresent : false;
                        return (
                          <tr key={sId}>
                            <td className="ps-4">
                              <div className="fw-bold">{getStudentName(m.StudentID)}</div>
                              <small className="text-muted">Roll: {getRollNo(m.StudentID)}</small>
                            </td>
                            <td className="text-center">
                              <span className={`badge rounded-pill ${isPresent ? 'bg-success' : 'bg-danger'}`}>
                                {isPresent ? 'Present' : 'Absent'}
                              </span>
                            </td>
                            <td className="text-end pe-4">
                              <button 
                                className={`btn btn-sm ${isPresent ? 'btn-outline-danger' : 'btn-primary'}`}
                                onClick={() => toggleAttendance(sId)}
                              >
                                {isPresent ? 'Mark Absent' : 'Mark Present'}
                              </button>
                            </td>
                          </tr>
                        );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* History View */
        <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th className="ps-4">Date</th>
                  <th>Student</th>
                  <th>Meeting</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {historyRecords.length === 0 ? (
                    <tr><td colSpan="4" className="text-center py-4">No records found</td></tr>
                ) : historyRecords.map(h => (
                  <tr key={h._id}>
                    <td className="ps-4">{new Date(h.Created || h.updatedAt).toLocaleDateString()}</td>
                    <td>
                        <div className="fw-bold">{getStudentName(h.StudentID)}</div>
                        <small className="text-muted">ID: {getRollNo(h.StudentID)}</small>
                    </td>
                    <td>{meetings.find(m => m._id === getId(h.ProjectMeetingID))?.MeetingPurpose || 'Project Meeting'}</td>
                    <td>
                      <span className={`badge rounded-pill ${h.IsPresent ? 'bg-success' : 'bg-danger'}`}>
                        {h.IsPresent ? 'Present' : 'Absent'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

export default FacultyAttendance;