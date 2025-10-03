import './App.css';
import { Route, Routes,Navigate  } from 'react-router-dom';
import { Login } from './page/Login';
import { Dashboard } from './page/Dashboard';
import { MyProfile } from './page/MyProfile';
import AttendancePage from './page/AttendancePage';
import PayslipsPage from './page/PayslipsPage';
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { RegisterPage } from './page/RegisterPage';
import { AnnouncementsPage } from './page/AnnouncementsPage';
import AdminDashboard from './admin/AdminDashboard';
import AdminAnnouncement from './admin/AdminAnnouncement';

function App() {
  return (
    <>
    <Routes>
      <Route path='/register' element={<RegisterPage />}/>
      <Route path='/' element={<Login />}/>
      <Route path='/dashboard' element={<Dashboard />}/>
      <Route path="/announcements" element={<AnnouncementsPage />} />
      <Route path='/profile' element={<MyProfile />}/>
      <Route path='/attendance' element={<AttendancePage />}/>
      <Route path='/payslips' element={<PayslipsPage />}/>
      
    <Route path="/admin" element={<AdminDashboard />}></Route>
     <Route path="admin/announcements" element={<AdminAnnouncement />} />
    </Routes>
    <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default App;
