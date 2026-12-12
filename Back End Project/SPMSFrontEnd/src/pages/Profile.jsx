import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

const Profile = () => {
    const [role] = useState(() => localStorage.getItem("role") || "student");
    const [userId] = useState(() => localStorage.getItem("userId"));
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [editFormData, setEditFormData] = useState({});
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            if (role === "admin") {
                setData({
                    name: "Admin User",
                    id: "ADMIN003",
                    email: "admin123@spms.edu",
                    phone: "+91 98765 43210",
                    department: "Administration",
                    designation: "System Administrator",
                    details: [
                        { label: "Role", value: "Super Admin" },
                        { label: "Access Level", value: "Level 5 (Full Access)" },
                        { label: "Department", value: "Computer Science" },
                        { label: "Joined", value: "Aug 2020" }
                    ]
                });
                setLoading(false);
                return;
            }

            if (!userId) {
                setError("User session expired. Please log in again.");
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                const endpoint = role === "student" ? `/student/id/${userId}` : `/staff/id/${userId}`;
                const res = await api.get(endpoint);
                const backendData = res.data?.data || res.data;

                if (role === "student") {
                    setData({
                        name: backendData.StudentName,
                        id: backendData.StudentID,
                        email: backendData.Email || "Not Provided",
                        phone: backendData.Phone || "Not Provided",
                        department: backendData.Department,
                        details: [
                            { label: "Department", value: backendData.Department },
                            { label: "Student ID", value: backendData.StudentID },
                            { label: "Email", value: backendData.Email || "N/A" },
                            { label: "Phone", value: backendData.Phone || "N/A" }
                        ],
                        project: {
                            name: "Student Project Management System",
                            type: "Major Project",
                            domain: "Web Development",
                            tech: "React, Node.js, MongoDB, Express.js",
                            guide: "Faculty Mentor",
                            status: "Ongoing",
                            progress: 75
                        }
                    });
                } else if (role === "faculty") {
                    setData({
                        name: backendData.StaffName,
                        id: backendData.StaffID || "FAC" + backendData._id.slice(-3),
                        email: backendData.Email || "Not Provided",
                        phone: backendData.Phone || "Not Provided",
                        department: "Computer Science Engineering", // Default or from data if available
                        designation: backendData.Description || "Faculty Member",
                        details: [
                            { label: "Staff Name", value: backendData.StaffName },
                            { label: "Designation", value: backendData.Description || "Faculty" },
                            { label: "Phone", value: backendData.Phone || "N/A" },
                            { label: "Email", value: backendData.Email || "N/A" }
                        ]
                    });
                }
            } catch (err) {
                console.error("Profile fetch error:", err);
                setError("Could not load profile data.");
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [role, userId]);

    const handleEditToggle = () => {
        if (!isEditing) {
            setEditFormData({
                name: data.name,
                email: data.email,
                phone: data.phone,
                designation: data.designation || "",
                department: data.department || ""
            });
        }
        setIsEditing(!isEditing);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setEditFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = async () => {
        if (!editFormData.name.trim()) {
            alert("Name is required");
            return;
        }

        setIsSaving(true);
        try {
            const endpoint = role === "student" ? `/student/id/${userId}` : `/staff/id/${userId}`;
            const payload = role === "student" ? {
                StudentName: editFormData.name,
                Email: editFormData.email,
                Phone: editFormData.phone,
                Department: editFormData.department
            } : {
                StaffName: editFormData.name,
                Email: editFormData.email,
                Phone: editFormData.phone,
                Description: editFormData.designation
            };

            const res = await api.put(endpoint, payload);
            if (res.data && !res.data.error) {
                // Update local state display
                setData(prev => ({
                    ...prev,
                    name: editFormData.name,
                    email: editFormData.email,
                    phone: editFormData.phone,
                    designation: role === 'faculty' ? editFormData.designation : prev.designation,
                    department: role === 'student' ? editFormData.department : prev.department,
                    details: prev.details.map(detail => {
                        const label = detail.label.toLowerCase();
                        if (label.includes("name")) return { ...detail, value: editFormData.name };
                        if (label.includes("email")) return { ...detail, value: editFormData.email || "N/A" };
                        if (label.includes("phone")) return { ...detail, value: editFormData.phone || "N/A" };
                        if (label === "designation") return { ...detail, value: editFormData.designation };
                        if (label === "department") return { ...detail, value: editFormData.department };
                        return detail;
                    })
                }));

                // Update localStorage to sync with Navbar/Sidebar
                localStorage.setItem('userName', editFormData.name);
                localStorage.setItem('userEmail', editFormData.email);
                
                // Trigger storage event for other components to listen
                window.dispatchEvent(new Event('storage'));
                
                setIsEditing(false);
                alert("Profile updated successfully!");
            } else {
                alert(res.data?.message || "Failed to update profile");
            }
        } catch (err) {
            console.error("Save error:", err);
            alert("Error: Could not save profile changes.");
        } finally {
            setIsSaving(false);
        }
    };

    // Reverted to static teal color as requested
    const roleColor = 'info';

    return (
        <div className="container-fluid fade-in-up">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h4 className="fw-semibold">My Profile</h4>
                {!loading && !error && role !== 'admin' && (
                    <div className="d-flex gap-2">
                        {isEditing ? (
                            <>
                                <button 
                                    className="btn btn-outline-secondary d-flex align-items-center gap-2"
                                    onClick={() => setIsEditing(false)}
                                    disabled={isSaving}
                                >
                                    Cancel
                                </button>
                                <button 
                                    className={`btn btn-${roleColor} d-flex align-items-center gap-2 shadow-lg`}
                                    onClick={handleSave}
                                    disabled={isSaving}
                                >
                                    {isSaving ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm" role="status"></span>
                                            <span>Saving...</span>
                                        </>
                                    ) : (
                                        <>
                                            <i className="bi bi-check-lg"></i>
                                            <span>Save Changes</span>
                                        </>
                                    )}
                                </button>
                            </>
                        ) : (
                            <button 
                                className={`btn btn-${roleColor} d-flex align-items-center gap-2 shadow-lg`}
                                onClick={handleEditToggle}
                            >
                                <i className="bi bi-pencil-square"></i>
                                <span>Edit Profile</span>
                            </button>
                        )}
                    </div>
                )}
            </div>

            {loading ? (
                <div className="d-flex justify-content-center align-items-center py-5">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            ) : error ? (
                <div className="alert alert-danger shadow-sm border-0 rounded-4 p-4 text-center">
                    <i className="bi bi-exclamation-triangle fs-1 d-block mb-3"></i>
                    <h5 className="fw-bold">Oops! Something went wrong</h5>
                    <p className="mb-0">{error}</p>
                    <button className="btn btn-primary mt-3 px-4" onClick={() => window.location.reload()}>
                        Try Again
                    </button>
                </div>
            ) : !data ? (
                <div className="text-center py-5">No profile data found.</div>
            ) : (
                <div className="row g-4">
                    {/* ... rest of the row ... */}
                    <div className="col-lg-4">
                        <div className="glass-card h-100 p-4 text-center position-relative overflow-hidden">
                            <div className={`position-absolute top-0 start-0 w-100 h-100 bg-light opacity-10`} style={{ filter: 'blur(60px)', zIndex: -1 }}></div>
                            <div className="d-flex justify-content-center mb-4">
                                <div className={`rounded-circle p-1 border border-${roleColor} border-opacity-25 shadow-glow position-relative`}>
                                    <img
                                        src={`https://ui-avatars.com/api/?name=${encodeURIComponent(data.name)}&background=random&color=fff&size=150`}
                                        alt="Profile"
                                        className="rounded-circle"
                                        style={{ width: '120px', height: '120px', objectFit: 'cover' }}
                                    />
                                    <span className="position-absolute bottom-0 end-0 p-2 bg-success border border-dark rounded-circle">
                                        <span className="visually-hidden">Online</span>
                                    </span>
                                </div>
                            </div>

                            {isEditing ? (
                                <div className="mb-3 px-3">
                                    <input
                                        type="text"
                                        className="form-control text-center fw-bold"
                                        name="name"
                                        value={editFormData.name}
                                        onChange={handleInputChange}
                                        placeholder="Full Name"
                                    />
                                </div>
                            ) : (
                                <h4 className="fw-bold mb-1">{data.name}</h4>
                            )}
                            
                            <p className={`text-${roleColor} fw-medium mb-1`}>{data.id}</p>
                            
                            {isEditing ? (
                                <div className="mb-4 px-3">
                                    <input
                                        type="email"
                                        className="form-control text-center small text-muted"
                                        name="email"
                                        value={editFormData.email}
                                        onChange={handleInputChange}
                                        placeholder="Email Address"
                                    />
                                </div>
                            ) : (
                                <p className="text-muted small mb-4">{data.email}</p>
                            )}

                            <div className="d-grid gap-2">
                                <button className="btn btn-white w-100 d-flex align-items-center justify-content-center gap-2">
                                    <i className="bi bi-envelope"></i> Message
                                </button>
                            </div>

                            <div className="mt-4 pt-4 border-top border-light border-opacity-10 text-start">
                                <p className="text-xs text-uppercase text-muted fw-bold mb-3 ls-wider">Contact Information</p>
                                <div className="d-flex align-items-center gap-3 mb-3">
                                    <div className={`bg-white bg-opacity-10 p-2 rounded text-${roleColor}`}>
                                        <i className="bi bi-telephone"></i>
                                    </div>
                                    <div className="flex-grow-1">
                                        <p className="small text-muted mb-0">Phone</p>
                                        {isEditing ? (
                                            <input
                                                type="text"
                                                className="form-control form-control-sm"
                                                name="phone"
                                                value={editFormData.phone}
                                                onChange={handleInputChange}
                                            />
                                        ) : (
                                            <p className="mb-0 fw-medium">{data.phone}</p>
                                        )}
                                    </div>
                                </div>
                                <div className="d-flex align-items-center gap-3">
                                    <div className={`bg-white bg-opacity-10 p-2 rounded text-${roleColor}`}>
                                        <i className="bi bi-geo-alt"></i>
                                    </div>
                                    <div className="flex-grow-1">
                                        <p className="small text-muted mb-0">{role === 'student' ? 'Department' : 'Designation'}</p>
                                        {isEditing ? (
                                            <input
                                                type="text"
                                                className="form-control form-control-sm"
                                                name={role === 'student' ? 'department' : 'designation'}
                                                value={role === 'student' ? editFormData.department : editFormData.designation}
                                                onChange={handleInputChange}
                                            />
                                        ) : (
                                            <p className="mb-0 fw-medium">{role === 'student' ? data.department : data.designation}</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-8">
                        <div className="d-flex flex-column gap-4">
                            <div className="glass-card p-4">
                                <h5 className="fw-bold mb-4 d-flex align-items-center gap-2">
                                    <i className={`bi bi-person-lines-fill text-${roleColor}`}></i>
                                    Personal Details
                                </h5>

                                <div className="table-responsive">
                                    <table className="table table-borderless mb-0">
                                        <tbody>
                                            {data.details.map((item, index) => (
                                                <tr key={index} className="border-bottom border-light border-opacity-10">
                                                    <td className="text-muted py-3 ps-0" style={{ width: '30%' }}>{item.label}</td>
                                                    <td className="fw-medium py-3 text-dark">{item.value}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {role === 'student' && data.project && (
                                <div className="glass-card p-4">
                                    <h5 className="fw-bold mb-4 d-flex align-items-center gap-2">
                                        <i className={`bi bi-kanban text-${roleColor}`}></i>
                                        Assigned Project
                                    </h5>

                                    <div className="table-responsive mb-4">
                                        <table className="table table-borderless mb-0">
                                            <tbody>
                                                <tr className="border-bottom border-light border-opacity-10">
                                                    <td className="text-muted py-3 ps-0" style={{ width: '30%' }}>Project Name</td>
                                                    <td className="fw-medium py-3 text-dark">{data.project.name}</td>
                                                </tr>
                                                <tr className="border-bottom border-light border-opacity-10">
                                                    <td className="text-muted py-3 ps-0">Type</td>
                                                    <td className="fw-medium py-3 text-dark">{data.project.type}</td>
                                                </tr>
                                                <tr>
                                                    <td className="text-muted py-3 ps-0">Status</td>
                                                    <td className="py-3">
                                                        <span className="badge bg-warning text-dark rounded-pill px-3">{data.project.status}</span>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>

                                    <div>
                                        <div className="d-flex justify-content-between align-items-end mb-2">
                                            <span className="text-muted small fw-medium">Project Progress</span>
                                            <span className={`fw-bold text-${roleColor}`}>{data.project.progress}%</span>
                                        </div>
                                        <div className="progress bg-white bg-opacity-10" style={{ height: '8px' }}>
                                            <div
                                                className={`progress-bar bg-${roleColor} rounded-pill`}
                                                role="progressbar"
                                                style={{ width: `${data.project.progress}%` }}
                                                aria-valuenow={data.project.progress}
                                                aria-valuemin="0"
                                                aria-valuemax="100"
                                            ></div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Profile;
