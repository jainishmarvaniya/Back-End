import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PrivateRoute from "./components/PrivateRoute";
import Profile from "./pages/Profile";

import AdminDashboard from "./pages/AdminDashboard";
import FacultyDashboard from "./pages/FacultyDashboard";
import StudentDashboard from "./pages/StudentDashboard";

// Admin pages
import AdminProjects from "./pages/Admin/Projects";
import AdminMeetings from "./pages/Admin/Meetings";
import AdminReports from "./pages/Admin/Reports";
import ProjectTypes from "./pages/Admin/ProjectTypes";
import StaffManagement from "./pages/Admin/Staff";
import StudentManagement from "./pages/Admin/Students";
import GroupMembers from "./pages/Admin/GroupMembers";
import AdminGroups from "./pages/Admin/Groups";
import AdminAttendance from "./pages/Admin/Attendance";

// Faculty pages
import FacultyProjects from "./pages/Faculty/Projects";
import FacultyMeetings from "./pages/Faculty/Meetings";
import FacultyReports from "./pages/Faculty/Reports";
import FacultyAttendance from "./pages/Faculty/Attendance";
import FacultyDocuments from "./pages/Faculty/Documents";
import FacultyGroups from "./pages/Faculty/Groups";
import FacultyGroupMembers from "./pages/Faculty/GroupMembers";

// Student pages
import StudentProjects from "./pages/Student/Projects";
import StudentMeetings from "./pages/Student/Meetings";
import StudentDocuments from "./pages/Student/Documents";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
         
        </Route>

        <Route
          element={
            <PrivateRoute>
              <MainLayout />
            </PrivateRoute>
          }
        >
          <Route
            path="/admin"
            element={
              <PrivateRoute allowedRoles={["admin"]}>
                <Outlet />
              </PrivateRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="project-types" element={<ProjectTypes />} />
            <Route path="projects" element={<AdminProjects />} />
            <Route path="staff" element={<StaffManagement />} />
            <Route path="students" element={<StudentManagement />} />
            <Route path="groups" element={<AdminGroups />} />
            <Route path="group-members" element={<GroupMembers />} />
            <Route path="meetings" element={<AdminMeetings />} />
            <Route path="attendance" element={<AdminAttendance />} />
            <Route path="reports" element={<AdminReports />} />
          </Route>

          <Route
            path="/faculty"
            element={
              <PrivateRoute allowedRoles={["faculty"]}>
                <Outlet />
              </PrivateRoute>
            }
          >
            <Route index element={<FacultyDashboard />} />
            <Route path="projects" element={<FacultyProjects />} />
            <Route path="groups" element={<FacultyGroups />} />
            <Route path="group-members" element={<FacultyGroupMembers />} />
            <Route path="meetings" element={<FacultyMeetings />} />
            <Route path="attendance" element={<FacultyAttendance />} />
            <Route path="reports" element={<FacultyReports />} />
            <Route path="documents" element={<FacultyDocuments />} />
          </Route>

          <Route
            path="/student"
            element={
              <PrivateRoute allowedRoles={["student"]}>
                <Outlet />
              </PrivateRoute>
            }
          >
            <Route index element={<StudentDashboard />} />
            <Route path="projects" element={<StudentProjects />} />
            <Route path="meetings" element={<StudentMeetings />} />
            <Route path="documents" element={<StudentDocuments />} />
          </Route>

          <Route path="profile" element={<Profile />} />
        </Route>

        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
