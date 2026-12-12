import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import api from '../api/axios';

const TopNavbar = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    name: 'User',
    displayId: 'ID: ---',
    email: 'email@spms.edu',
    initials: 'U'
  });
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef(null);

  const userId = localStorage.getItem('userId');
  const role = localStorage.getItem('role');

  useEffect(() => {
    const role = localStorage.getItem('role');
    const name = role === 'admin' ? 'Administrator' : (localStorage.getItem('userName') || 'User');
    const displayId = role === 'admin' ? 'ADMIN' : (localStorage.getItem('displayId') || 'ID: ---');
    const email = role === 'admin' ? 'admin@spms.edu' : (localStorage.getItem('userEmail') || 'No Email');
    
    // Get initials for profile badge
    const initials = name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);

    setUser({ name, displayId, email, initials });

    if (userId) {
      fetchNotifications();
      // Poll for new notifications every 30 seconds
      const interval = setInterval(fetchNotifications, 30000);
      return () => clearInterval(interval);
    }
  }, [userId]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const fetchNotifications = async () => {
    try {
      if (!userId) return;
      const res = await api.get(`/notification/user/${userId}`);
      if (res.data && !res.data.error) {
        const data = res.data.data || [];
        setNotifications(data);
        setUnreadCount(data.filter(n => !n.IsRead).length);
      }
    } catch (err) {
      console.error("Error fetching notifications:", err);
    }
  };

  const handleMarkAsRead = async (id) => {
    try {
      await api.put(`/notification/read/${id}`);
      fetchNotifications();
    } catch (err) {
      console.error("Error marking notification as read:", err);
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await api.put(`/notification/read-all/${userId}`);
      fetchNotifications();
    } catch (err) {
      console.error("Error marking all notifications as read:", err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
    localStorage.removeItem('displayId');
    localStorage.removeItem('userEmail');
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand glass-header px-4 py-3 sticky-top" style={{ height: '80px', zIndex: 1000 }}>
      <div className="container-fluid p-0">
        <div>
          <h5 className="mb-0 fw-bold text-gradient-primary">SPMS Portal</h5>
          <p className="text-muted small mb-0 d-none d-md-block">Student Project Management System</p>
        </div>

        <div className="d-flex align-items-center gap-4">
          {/* Notifications */}
          <div className="position-relative" ref={notificationRef}>
            <button 
              className="btn btn-light rounded-circle position-relative p-2 text-muted hover-scale border-0"
              onClick={() => setShowNotifications(!showNotifications)}
            >
              <i className="bi bi-bell"></i>
              {unreadCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger border border-white" style={{ fontSize: '0.6rem', padding: '0.25em 0.4em' }}>
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="dropdown-menu show dropdown-menu-end glass-panel border-glass mt-3 rounded-4 overflow-hidden shadow-lg p-0" style={{ width: '320px', position: 'absolute', top: '100%', right: 0 }}>
                <div className="p-3 border-bottom border-light border-opacity-10 d-flex justify-content-between align-items-center bg-white bg-opacity-5">
                  <h6 className="mb-0 fw-bold">Notifications</h6>
                  {unreadCount > 0 && (
                    <button className="btn btn-link btn-sm p-0 text-primary text-decoration-none small" onClick={handleMarkAllAsRead}>
                      Mark all as read
                    </button>
                  )}
                </div>
                <div className="overflow-auto custom-scrollbar" style={{ maxHeight: '400px' }}>
                  {notifications.length > 0 ? (
                    notifications.map((n) => (
                      <div 
                        key={n._id} 
                        className={`p-3 border-bottom border-light border-opacity-10 position-relative transition-all cursor-pointer ${!n.IsRead ? 'bg-primary bg-opacity-5' : 'hover-bg-light'}`}
                        onClick={() => {
                          if (!n.IsRead) handleMarkAsRead(n._id);
                          if (n.ActionUrl) navigate(n.ActionUrl);
                          setShowNotifications(false);
                        }}
                      >
                        <div className="d-flex gap-3">
                          <div className={`rounded-circle bg-${n.Type?.toLowerCase() || 'info'} bg-opacity-10 center-flex text-${n.Type?.toLowerCase() || 'info'}`} style={{ width: 32, height: 32, flexShrink: 0 }}>
                            <i className={`bi bi-${n.Type === 'Success' ? 'check-circle' : n.Type === 'Warning' ? 'exclamation-triangle' : n.Type === 'Danger' ? 'x-circle' : 'info-circle'}`}></i>
                          </div>
                          <div>
                            <p className={`small mb-1 ${!n.IsRead ? 'fw-bold text-dark' : 'text-muted'}`}>
                              {n.Message}
                            </p>
                            <span className="text-muted" style={{ fontSize: '0.65rem' }}>
                              {new Date(n.Created).toLocaleString()}
                            </span>
                          </div>
                        </div>
                        {!n.IsRead && (
                          <div className="position-absolute top-50 end-0 translate-middle-y me-3">
                            <div className="bg-primary rounded-circle" style={{ width: 8, height: 8 }}></div>
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="p-5 text-center">
                      <i className="bi bi-bell-slash fs-2 text-muted opacity-25 d-block mb-2"></i>
                      <p className="small text-muted mb-0">No notifications yet</p>
                    </div>
                  )}
                </div>
                {notifications.length > 0 && (
                  <div className="p-2 text-center bg-light bg-opacity-5">
                    <button className="btn btn-link btn-sm text-muted text-decoration-none small w-100">
                      View all notifications
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="vr h-50 my-auto text-muted opacity-25"></div>

          {/* Profile Dropdown */}
          <div className="dropdown">
            <button
              className="btn btn-transparent border-0 p-0 d-flex align-items-center gap-3 dropdown-toggle-no-caret hover-scale"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <div className="text-end d-none d-sm-block">
                <div className="fw-semibold text-dark small">{user.name}</div>
                <div className="text-muted userid-text" style={{ fontSize: '0.7rem' }}>{user.displayId}</div>
              </div>
              <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center fw-bold shadow-glow" style={{ width: 42, height: 42, fontSize: '0.9rem' }}>
                {user.initials}
              </div>
            </button>

            <ul className="dropdown-menu dropdown-menu-end glass-panel border-glass mt-3 rounded-4 overflow-hidden shadow-lg p-2" style={{ minWidth: '220px' }}>
              <li className="px-3 py-3 border-bottom border-light border-opacity-10 mb-2">
                <div className="fw-bold text-dark">{user.name}</div>
                <div className="small text-muted text-truncate">{user.email}</div>
              </li>
              <li>
                <Link to="/profile" className="dropdown-item py-2 px-3 d-flex align-items-center gap-2 rounded-3 text-muted selection:bg-primary-subtle text-decoration-none">
                  <i className="bi bi-person fs-5"></i> <span className="small fw-medium">My Profile</span>
                </Link>
              </li>
              <li>
                <button className="dropdown-item py-2 px-3 d-flex align-items-center gap-2 rounded-3 text-muted">
                  <i className="bi bi-gear fs-5"></i> <span className="small fw-medium">Settings</span>
                </button>
              </li>
              <li><hr className="dropdown-divider my-2 border-light border-opacity-10" /></li>
              <li>
                <button 
                  className="dropdown-item py-2 px-3 d-flex align-items-center gap-2 rounded-3 text-danger hover:bg-danger-subtle"
                  onClick={handleLogout}
                >
                  <i className="bi bi-box-arrow-right fs-5"></i> <span className="small fw-medium">Logout</span>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default TopNavbar;
