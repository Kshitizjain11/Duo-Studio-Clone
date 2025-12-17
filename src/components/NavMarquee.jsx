import React from "react";
import "./../navMarquee.css";

const NavMarquee = ({ text }) => {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#EDBFFF]">
      <div className="nav-marquee-outer">
        <div className="nav-marquee-track">
          {Array(10).fill(0).map((_, i) => (
            <span className="nav-marquee-text ppmori" key={i}>{text}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NavMarquee;
