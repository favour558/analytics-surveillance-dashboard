import { useState } from 'react'
import './App.css'
 import LoginPage from './pages/LoginPage'
 import DashboardPage from './pages/DashboardPage'
 import { AuthContext } from './context/AuthContext'
 import { useAuth } from './hooks/useAuth'
 import { Routes,Route, Navigate } from 'react-router-dom'
 import ProtectedRoute from './components/ProtectedRoute'
import LogsPage from './pages/LogsPage'
function App() {


  return (
    <>
    <div className='max-w-xl m-auto p-2'>
     <Routes>
       <Route path='/' element = { <Navigate to={'/login'} replace /> } />
        <Route path='/login' element = {<LoginPage />} />
        <Route element = {<ProtectedRoute />}>
         <Route path='/dashboardpage' element = {<DashboardPage />} />
        </Route>
         <Route element = {<ProtectedRoute />}>
          <Route path='/logs' element = {<LogsPage />} />
         </Route>
     </Routes>
     </div>
    </>
  )
}

export default App
