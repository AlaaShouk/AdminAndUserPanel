import React from 'react'
import Cookies from "js-cookie";

import Sidebar from '../Compnent/Sidebar/Sidebar';
import ColorSwitcher from '../Compnent/ColorSwitcher/ColorSwitcher';
import { Outlet } from 'react-router-dom';

//  function goToUser() {
//     Cookies.set("isAdmin", "false");
//     window.location.reload()
//     window.location.href = '/adminDashboard';
//   }

function AdminLayout() {
  return (
    <div>
      <div style={{ display: 'flex', flexDirection: 'row' , height: '100vh'}}>
      <Sidebar/>
      </div>
      <div style={{ position: 'fixed', top: '20px', right: '10px' }}>
     <ColorSwitcher/>
     </div>
     <Outlet/>
     <div style={{ position: 'fixed', top: '30px', right: '350px' }}>
      <button style={{ borderRadius: '10px', padding: '8px 16px', backgroundColor: ' #16a34a', color: '#fff', border: 'none', cursor: 'pointer' }}
      onClick={() => {
                Cookies.set("isAdmin","false");
                window.location.href = "/UserDashboard"  ;
            }}>
                Go to user
            </button>
            </div>
    </div>
  )
}

export default AdminLayout
