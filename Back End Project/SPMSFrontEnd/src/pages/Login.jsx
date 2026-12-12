import { useNavigate, Link } from 'react-router-dom'
import { useState } from 'react'
import api from '../api/axios'

const Login = () => {
  const navigate = useNavigate()
  const [role, setRole] = useState('student')
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setErrorMsg('')

    const normalizeResponse = (data) => {
      // Converts nested response formats into a flat object
      if (!data || typeof data !== 'object') return data
      if (data.data && typeof data.data === 'object') return data.data
      return data
    }

    const extractToken = (obj) => {
      if (!obj || typeof obj !== 'object') return null
      const candidates = ['token', 'accessToken', 'jwt', 'authToken']
      for (const key of candidates) {
        if (typeof obj[key] === 'string' && obj[key].split('.').length === 3) {
          return obj[key]
        }
      }
      // Fallback: first string that looks like a JWT
      for (const val of Object.values(obj)) {
        if (typeof val === 'string' && val.split('.').length === 3) {
          return val
        }
      }
      return null
    }

    try {
          let endpoint = "";
          let payload = {};

          if (role === "student") {
            endpoint = "/student/login";
            payload = { StudentName: identifier, password };
          }
          else if(role === "faculty"){
            endpoint = "/staff/login";
            payload = { StaffName: identifier, password };
          }
          else if(role === "admin"){
            if (identifier === "admin" && password === "admin@123") {
              localStorage.setItem('token', 'static-admin-token');
              localStorage.setItem('role', 'admin');
              localStorage.setItem('userName', 'Administrator');
              localStorage.setItem('displayId', 'ADMIN');
              localStorage.setItem('userEmail', 'admin@spms.edu');
              navigate('/admin');
              return;
            } else {
              setErrorMsg('Invalid administrator credentials.');
              setIsLoading(false);
              return;
            }
          }

      const response = await api.post(endpoint, payload);

      const normalized = normalizeResponse(response.data);
      const token = extractToken(normalized);
      const message = normalized?.message || normalized?.msg || response.data?.message;


      if (token) {
        localStorage.setItem('token', token);
        localStorage.setItem('role', role);
        
        // Store user details for navbar/profile
        const userId = normalized?._id || normalized?.id || normalized?.data?._id;
        const userName = normalized?.StudentName || normalized?.StaffName || (role === 'admin' ? 'Administrator' : null);
        const displayId = normalized?.StudentID || normalized?.StaffID || (role === 'admin' ? 'ADMIN' : null);

        if (userId) localStorage.setItem('userId', userId);
        if (userName) localStorage.setItem('userName', userName);
        if (displayId) localStorage.setItem('displayId', displayId);
        if (normalized?.Email) localStorage.setItem('userEmail', normalized.Email);

        if (role === 'admin') {
          navigate('/admin')
        } else if (role === 'faculty') {
          navigate('/faculty')
        } else {
          navigate('/student')
        }
      } else {
        setErrorMsg(message || 'Login failed. Invalid credentials.');
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Server error. Please try again.');
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center p-4">
      <div className='glass-panel p-4 rounded-4 fade-in-up' style={{ maxWidth: '500px', width: '100%' }}>

        <div className='text-center mb-4'>
          <div className="d-inline-flex align-items-center justify-content-center bg-primary bg-opacity-25 text-primary rounded-circle mb-4 shadow-glow" style={{ width: '80px', height: '80px' }}>
            <i className="bi bi-mortarboard-fill fs-1 text-gradient-primary"></i>
          </div>
          <h2 className='fw-bold mb-2 text-dark'>Welcome Back</h2>
          <p className='text-muted'>Sign in to your SPMS account</p>
        </div>

        <form onSubmit={handleLogin}>
          {errorMsg && (
            <div className="alert alert-danger mb-4" role="alert">
              {errorMsg}
            </div>
          )}
          
          <div className='mb-4'>
            <label className='form-label text-sm fw-medium text-muted ps-1'>
              {role === 'student' ? 'Student Name' : role === 'faculty' ? 'Faculty Name' : 'Admin Name'}
            </label>
            <div className="input-group">
              <span className="input-group-text border-end-0 bg-white text-primary">
                <i className={role === 'student' ? "bi bi-person-circle" : "bi bi-person-badge"}></i>
              </span>
              <input
                type='text'
                className='form-control border-start-0 ps-0 bg-white text-dark'
                placeholder={
                  role === 'student'
                    ? 'Enter your student name'
                    : role === 'admin'
                      ? 'Enter your admin name'
                      : 'Enter your staff name'
                }
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                required
              />
            </div>
          </div>

          <div className='mb-4'>
            <label className='form-label text-sm fw-medium text-muted ps-1'>Password</label>
            <div className="input-group">
              <span className="input-group-text border-end-0 bg-white text-primary">
                <i className="bi bi-lock"></i>
              </span>
              <input
                type='password'
                className='form-control border-start-0 ps-0 bg-white text-dark'
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <div className='mb-4'>
            <label className='form-label text-sm fw-medium text-muted ps-1'>Select Role</label>
            <div className="input-group">
              <span className="input-group-text border-end-0 bg-white text-primary">
                <i className="bi bi-person-badge"></i>
              </span>
              <select
                className='form-select border-start-0 ps-0 text-dark bg-white'
                value={role}
                onChange={e => setRole(e.target.value)}
              >
                <option value='student'>Student</option>
                <option value='faculty'>Faculty</option>
                <option value='admin'>Administrator</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className='btn btn-primary w-100 py-3 fw-bold d-flex align-items-center justify-content-center gap-2 shadow-lg mb-3'
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                <span>Signing in...</span>
              </>
            ) : (
              <>
                <span>Sign In</span>
                <i className="bi bi-arrow-right"></i>
              </>
            )}
          </button>
        </form>

        <div className="text-center mt-4 border-top border-secondary pt-4 opacity-50">
          <p className="small mb-0 text-muted">Don't have an account? <Link to="/register" className="fw-semibold text-primary text-decoration-none">Register</Link></p>
        </div>
      </div>
    </div>
  )
}

export default Login
