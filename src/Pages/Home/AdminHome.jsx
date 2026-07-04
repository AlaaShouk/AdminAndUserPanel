    import React from 'react'
    import './Home.css'
    import { useColor } from "../../Compnent/ColorSwitcher/ColorContext";
    import Dashboard from '../Dashboard/Dashboard';
    function AdminHome() {
    
      return (
        <div className='container' style={{ backgroundColor: useColor().bgColor }} >
           {/* <Dashboard style={{ backgroundColor: useColor().bgColor }}/> */}
        </div>
          
      )
    }
    
    export default AdminHome
    