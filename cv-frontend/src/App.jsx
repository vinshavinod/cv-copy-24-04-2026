import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import StudentRegisterPage from './pages/StudentRegistrationPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import QRPage from './pages/QRPage';
import HRLogin from './components/HRLogin';
import ProtectedRoute from './components/ProtectedRoute';
import Jobs from './pages/Jobs';
import JobList from './pages/JobList';
import EditJob from './pages/EditJob';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ResetPassword from './pages/ResetPassword';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<StudentRegisterPage />} />
        <Route path='/qr' element={<QRPage/>}/>
         <Route path="/hrlogin" element={<HRLogin />} />
         <Route
          path="/admin"
          element={
            <ProtectedRoute>
             <AdminDashboardPage />
            </ProtectedRoute>
          }
        />
        <Route path="/jobs" element={<Jobs />} />

        <Route path="/jobs-list" element={<JobList />} />

        <Route path="/edit-job/:id" element={<EditJob />} />

          <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/reset-password/:uid/:token" element={<ResetPassword />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
