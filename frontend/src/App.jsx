// App.jsx
import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import ResumeAnalyzer from './pages/ResumeAnalyzer'
import Jobs from './pages/Jobs'
import AdminPanel from './pages/AdminPanel'
import Profile from './pages/Profile'
import AIPlayground from './pages/AIPlayground'
import ProtectedRoute from './components/ProtectedRoute'

import Navbar from './components/NavbarClean'
import Sidebar from './components/Sidebar'

export default function App(){
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-700 text-white flex">
      <Sidebar />
      <div className="flex-1 pl-56">
        <Navbar />
        <Routes>
          {/* ✅ PUBLIC ROUTES - No protection needed */}
          <Route path='/' element={<Landing/>} />
          <Route path='/login' element={<Login/>} />
          <Route path='/signup' element={<Signup/>} />
          
          {/* ✅ PROTECTED ROUTES - Sabko ProtectedRoute mein wrap karo */}
          <Route path='/dashboard' element={
            <ProtectedRoute>
              <Dashboard/>
            </ProtectedRoute>
          } />
          
          <Route path='/resume' element={
            <ProtectedRoute>
              <ResumeAnalyzer/>
            </ProtectedRoute>
          } />
          
          <Route path='/ai' element={
            <ProtectedRoute>
              <AIPlayground/>
            </ProtectedRoute>
          } />
          
          <Route path='/jobs' element={
            <ProtectedRoute>
              <Jobs/>
            </ProtectedRoute>
          } />
          
          <Route path='/profile' element={
            <ProtectedRoute>
              <Profile/>
            </ProtectedRoute>
          } />
          
          <Route path='/admin' element={
            <ProtectedRoute adminOnly={true}>
              <AdminPanel/>
            </ProtectedRoute>
          } />
        </Routes>
      </div>
    </div>
  )
}