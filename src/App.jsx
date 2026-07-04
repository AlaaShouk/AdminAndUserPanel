import { useState } from 'react'
import { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Cookies from "js-cookie";
import './App.css'

import AdminLayout from './Layouts/AdminLayout';
import UserLayout from './Layouts/UserLayout';
import Home from './Pages/Home/Home';

const AdminHome = lazy(() => import('./Pages/Home/AdminHome'));
const UserHome = lazy(() => import('./Pages/Home/UserHome'));
const AboutUser = lazy(() => import('./Pages/UserPages/AboutUser'));


// import Header from './Compnent/Header/Header'
// import Sidebar from './Compnent/Sidebar/Sidebar'
// import Home from './Pages/Home/Home'
// import UserHome from './Pages/Home/UserHome'
// import AdminHome from './Pages/Home/AdminHome'
// import Dashboard from './Pages/Dashboard/Dashboard'
// import AboutUser from './Pages/UserPages/AboutUser'
// import Navbar from './Compnent/Navbar/Navbar'
// import { useColor } from './Compnent/ColorSwitcher/ColorContext';
// import { useEffect } from "react";

function ProtectedAdminRoute({ children }) {
  const isAdmin = Cookies.get("isAdmin") === "true";
  return isAdmin ? children : <Navigate to="/" replace />;
}

function App() {
  

  // const isAdmin = Cookies.get("isAdmin")  === "true";
    // const { bgColor } = useColor();

  return (
      <BrowserRouter>
      <Suspense fallback={<div>Loading...</div>}></Suspense>
      <Routes>
          
          {/* ADMIN */}
          <Route
            element={
              <ProtectedAdminRoute>
                <AdminLayout />
              </ProtectedAdminRoute>
            }
          >
            <Route path="/AdminDashboard" element={<AdminHome />} />
            <Route path="/User" element={<AdminHome />} />
            <Route path="/products" element={<AdminHome />} />
            <Route path="/Orders" element={<AdminHome />} />
            <Route path="/Reports" element={<AdminHome />} />
          </Route>

          {/* USER */}
          <Route element={<UserLayout />}>
            <Route index path="/userdashboard" element={<Home />} />
            <Route path="products" element={<Home />} />
            <Route path="Categories" element={<Home />} />
            <Route path="about" element={<AboutUser />} />
            <Route path="Contact" element={<Home />} />
          </Route>


        {/* USER */}
          {/* <Route  element={<div>
               <AdminLayout /> 
              <Outlet />
            </div>} >            
            <Route path="/AdminDashboard" element={
              <Suspense fallback={<div>Loading...</div>}>
                <AdminHome   />
              </Suspense>
              } />
          </Route>
           <Route            
            element={<div>
               <UserLayout />
              <Outlet />
            </div>} >
            <Route path="/" element={
              <Suspense fallback={<div>Loading...</div>}>
                <UserHome   />
              </Suspense>} />
          <Route path="/aboutUser" element={
              <Suspense fallback={<div>Loading...</div>}>
                <AboutUser     />
              </Suspense>} />
            <Route path="/UserDashboard" element={
               <Suspense fallback={<div>Loading...</div>}>
                <UserHome   />
              </Suspense>} />
          </Route> */}
       {/* <div className='grid-container'>
      <Header OpenSidebar={OpenSidebar}/>
      <Sidebar openSidebarToggle={openSidebarToggle} OpenSidebar={OpenSidebar}/>
       <Dashboard/>
       <Navbar/>
       <Home/>
    </div> */}

    </Routes>
    </BrowserRouter>
  )
}

export default App
