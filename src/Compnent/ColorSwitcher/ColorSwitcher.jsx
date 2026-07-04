import React from 'react'
import { useState } from 'react';
import { useColor } from "./ColorContext";
import { FaCheck } from "react-icons/fa";
import Cookies from "js-cookie";
import "./ColorSwitcher.css";


function ColorSwitcher() {

    const colors = [
  "#c7d2fe",
  "#d1fae5",
  "#ddd6fe",
  "#fde68a",
  "#fbcfe8",
  "#cbd5e1",
];
 const [selectedColor, setSelectedColor] = useState("");
// const [bgColor, setBgColor] = useState( Cookies.get("Color") || "#ffffff");
const { bgColor, setBgColor } = useColor();

  return (
    <div className="color-box" >
      <h4>Change Background Color</h4>

      <div className="color-list">
        {colors.map((color) => (
          <button
            onClick={() => setBgColor(color)}
            key={color}
            className="color-btn"
            style={{ backgroundColor: color }}
          >     {bgColor === color && (
              <FaCheck color="white" size={16} />
            )}
             </button>
        ))}
      </div>
    </div>
  );
}

export default ColorSwitcher;