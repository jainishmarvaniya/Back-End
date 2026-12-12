import { NavLink } from 'react-router-dom'
import { useEffect, useState } from 'react'

const Sidebar = () => {
  const [role, setRole] = useState(localStorage.getItem('role'))
  const [collapsed, setCollapsed] = useState(false)
  const [userName, setUserName] = useState(() => {
    const currentRole = localStorage.getItem('role')
    return currentRole === 'admin' ? 'Administrator' : (localStorage.getItem('userName') || 'User')
  })

  useEffect(() => {
    const handleStorageChange = () => {
      const currentRole = localStorage.getItem('role')
      setRole(currentRole)
      setUserName(currentRole === 'admin' ? 'Administrator' : (localStorage.getItem('userName') || 'User'))
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
    localStorage.removeItem('displayId');
    localStorage.removeItem('userEmail');
    window.location.href = '/login';
  };

  const adminMenu = [
    { path: '/admin', label: 'Dashboard', icon: 'bi-grid-fill' },
    { path: '/admin/projects', label: 'Projects', icon: 'bi-kanban' },
    { path: '/admin/groups', label: 'Groups', icon: 'bi-collection-play-fill' },
    { path: '/admin/group-members', label: 'Group Members', icon: 'bi-person-plus-fill' },
    { path: '/admin/staff', label: 'Staff Management', icon: 'bi-person-badge-fill' },
    { path: '/admin/students', label: 'Student Management', icon: 'bi-people-fill' },
    { path: '/admin/project-types', label: 'Project Types', icon: 'bi-tags-fill' },
    { path: '/admin/meetings', label: 'Meetings', icon: 'bi-calendar-range' },
    { path: '/admin/attendance', label: 'Attendance', icon: 'bi-check2-square' },
    { path: '/admin/reports', label: 'Reports', icon: 'bi-file-earmark-bar-graph' }
  ]


  const facultyMenu = [
    { path: '/faculty', label: 'Dashboard', icon: 'bi-grid-fill' },
    { path: '/faculty/projects', label: 'My Projects', icon: 'bi-journals' },
    { path: '/faculty/groups', label: 'Groups', icon: 'bi-people-fill' },
    { path: '/faculty/group-members', label: 'Project Assignments', icon: 'bi-person-plus-fill' },
    { path: '/faculty/meetings', label: 'Meetings', icon: 'bi-calendar-check' },
    { path: '/faculty/attendance', label: 'Mark Attendance', icon: 'bi-check2-square' },
    { path: '/faculty/reports', label: 'Reports', icon: 'bi-clipboard-data' },
    { path: '/faculty/documents', label: 'Documents', icon: 'bi-file-earmark-text' }
  ]


  const studentMenu = [
    { path: '/student', label: 'Dashboard', icon: 'bi-grid-fill' },
    { path: '/student/projects', label: 'My Project', icon: 'bi-box-seam' },
    { path: '/student/meetings', label: 'Meetings', icon: 'bi-calendar-week' },
    { path: '/student/documents', label: 'Documents', icon: 'bi-file-earmark-text' }
  ]

  const getMenu = () => {
    if (role === 'admin') return adminMenu
    if (role === 'faculty') return facultyMenu
    return studentMenu
  }

  const getRoleLabel = () => {
    if (role === 'admin') return 'Admin'
    if (role === 'faculty') return 'Faculty'
    return 'Student'
  }

  return (
    <div
      className='glass-panel border-end-0 border-right border-glass d-flex flex-column'
      style={{
        width: collapsed ? '80px' : '260px',
        maxHeight: '100vh',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        backgroundColor: 'var(--bg-glass-heavy)'
      }}
    >
      {/* Header */}
      <div className='d-flex align-items-center justify-content-between p-4 border-bottom border-light border-opacity-10' style={{ height: '80px' }}>
        {!collapsed && (
          <div className='d-flex align-items-center gap-2'>
            <div className="bg-primary text-white rounded-circle shadow-glow center-flex position-relative overflow-hidden" style={{ width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div className="position-absolute w-100 h-100 bg-white opacity-25"></div>
              <i className="bi bi-mortarboard-fill position-relative z-1"></i>
            </div>
            <h5 className='m-0 fw-bold text-dark tracking-tight'>SPMS</h5>
          </div>
        )}
        {collapsed && (
          <div className="bg-primary text-white rounded-circle shadow-glow center-flex mx-auto" style={{ width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <i className="bi bi-mortarboard-fill"></i>
          </div>
        )}

        {!collapsed && (
          <button
            className='btn btn-sm btn-transparent text-muted hover-scale p-1'
            onClick={() => setCollapsed(!collapsed)}
          >
            <i className='bi bi-chevron-left'></i>
          </button>
        )}
      </div>

      {/* Collapse Toggle for collapsed state accessible area */}
      {collapsed && (
        <div className="text-center py-2 border-bottom border-light border-opacity-10 cursor-pointer hover-bg-light" onClick={() => setCollapsed(false)} style={{ cursor: 'pointer' }}>
          <i className='bi bi-chevron-right text-muted'></i>
        </div>
      )}

      {/* User Profile Summary */}
      <div className='p-3 border-bottom border-light border-opacity-10 bg-white'>
        <div className={`d-flex align-items-center ${collapsed ? 'justify-content-center' : 'gap-3'}`}>
          <div className="rounded-circle bg-dark border border-light border-opacity-10 d-flex align-items-center justify-content-center text-white" style={{ width: 40, height: 40 }}>
            <i className="bi bi-person-fill fs-5"></i>
          </div>

          {!collapsed && (
            <div className="overflow-hidden">
              <div className='fw-semibold text-dark text-white small'>{userName}</div>
              <span className={`badge ${role === 'admin' ? 'bg-danger' : role === 'faculty' ? 'bg-success' : 'bg-primary'} bg-opacity-25 text-white border border-light border-opacity-25 fw-normal rounded-pill px-2`} style={{ fontSize: '0.65rem' }}>
                {getRoleLabel()}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Custom Scroll area */}
      <div className="flex-grow-1 overflow-y-auto custom-scrollbar p-3">
        <ul className='nav flex-column gap-1'>
          {getMenu().map((item, index) => (
            <li className='nav-item' key={index}>
              <NavLink
                to={item.path}
                end={item.path === '/admin' || item.path === '/faculty' || item.path === '/student'}
                className={({ isActive }) =>
                  `nav-link d-flex align-items-center gap-3 rounded-3 px-3 py-2.5 transition-all ${isActive
                    ? 'bg-primary text-white shadow-glow'
                    : 'text-muted hover-bg-white-10 text-hover-white'
                  }`
                }
              >
                <i className={`bi ${item.icon} fs-5`}></i>
                {!collapsed && <span className="small fw-medium">{item.label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      {/* Logout */}
      <div className='p-3 border-top border-light border-opacity-10' style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
        <button
          className={`btn ${collapsed ? 'text-danger' : 'btn-outline-secondary border-light border-opacity-25 text-danger-hover'} w-100 d-flex align-items-center justify-content-center gap-2`}
          onClick={handleLogout}
        >
          <i className='bi bi-box-arrow-right'></i>
          {!collapsed && <span className="text-muted">Sign Out</span>}
        </button>
      </div>
    </div>
  )
}

export default Sidebar
