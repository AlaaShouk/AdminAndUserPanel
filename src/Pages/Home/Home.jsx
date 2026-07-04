import React from 'react'
import './Home.css'
import { useColor } from "../../Compnent/ColorSwitcher/ColorContext";
function Home() {

  const { bgColor } = useColor();
        console.log(bgColor);
  return (
    <div className='hero' style={{ backgroundColor: bgColor ,  minHeight: "100vh" }}>
      <div> 
        <h1>Discover Amazing Products</h1>
        <p>Find thes best products at the best prices. Quality you can trust, deals youwill love!</p>
      </div>
      <div className='hero-buttons'>
        <button className='btn-primary'>Shop Now</button>
        <button className='btn-secondary'>Explore Categories</button>
      </div>
    </div>
  )
}

export default Home
