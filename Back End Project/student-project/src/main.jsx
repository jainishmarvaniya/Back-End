import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./component/Layout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import GroupList from "./pages/GroupList";
import Profile from "./pages/Profile";
import MeetingList from "./pages/MeetingList";
import ReportList from "./pages/ReportList";
import ProposalList from "./pages/ProposalList";
import Signup from "./pages/Signup";
import GroupForm from './pages/GroupForm';
import ProposalForm from './pages/ProposalForm';
import MeetingForm from './pages/MeetingForm';
import ReportForm from './pages/ReportForm';
import AdminPage from './pages/AdminPage';
import FacultyPage from './pages/FacultyPage';
import StudentPage from './pages/StudentPage';
const root = createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
         <Route path="/signup" element={<Signup />} />
        <Route path="/app" element={<Layout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="group" element={<GroupList/>} />
          <Route path="proposal" element={<ProposalList />} />
          <Route path="meeting" element={<MeetingList />} />
          <Route path="reports" element={<ReportList />} />
          <Route path="profile" element={<Profile />} />
          <Route path="group/add" element={<GroupForm />} />
          <Route path="proposal/submit" element={<ProposalForm/>}/>
          <Route path="Meeting/schedule" element={<MeetingForm/>}/>
          <Route path="report/form" element={<ReportForm/>}/>
          <Route path="admin" element={<AdminPage />} />
          <Route path="faculty" element={<FacultyPage />} />
          <Route path="student" element={<StudentPage />} />
        </Route>
          
          <Route path="/" element={<Login />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
