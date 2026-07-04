import React from 'react'
import Home from '../Pages/Home/Home';
import Navbar from '../Compnent/Navbar/Navbar';
import { Outlet, useNavigate } from 'react-router-dom';
import { useColor } from '../Compnent/ColorSwitcher/ColorContext';
import { Children } from 'react';
import Cookies from 'js-cookie';

function UserLayout() {

    const { bgColor } = useColor();
    const navigate = useNavigate(); 

  return (
    <>
   <Navbar />
   <div>
      <div>
       
           {/* <button onClick={() => {
                Cookies.set("isAdmin","true");
                navigate("/AdminDashboard");
            }}>
                Go to admin
            </button> */}
      </div>
      <Outlet />
       {/* <button onClick={() => {
                navigate("/about");
                console.log("About");
            }}>
                About
            </button> */}
    </div>
        </>
  )
}

export default UserLayout
