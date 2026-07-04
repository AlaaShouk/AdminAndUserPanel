import { createContext, useContext, useEffect, useState } from "react";
import Cookies from "js-cookie";

const ColorContext = createContext();

export const ColorProvider = ({ children }) => {
  const [bgColor, setBgColor] = useState(
    Cookies.get("Color") || "#ffffff"
  );

  useEffect(() => {
    Cookies.set("Color", bgColor);
    document.body.style.backgroundColor = bgColor;
  }, [bgColor]);

  return (
    <ColorContext.Provider value={{ bgColor, setBgColor }}>
      {children}
    </ColorContext.Provider>
  );
};

export const useColor = () => useContext(ColorContext);