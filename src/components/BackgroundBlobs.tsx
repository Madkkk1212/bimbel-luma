"use client";

import React from "react";

export default function BackgroundBlobs() {
  return (
    <div className="bg-layer" aria-hidden="true">
      <div 
        className="blob" 
        style={{ 
          width: "600px", 
          height: "600px", 
          top: "-200px", 
          left: "-100px", 
          background: "radial-gradient(circle, rgba(79,140,255,0.2) 0%, transparent 70%)" 
        }} 
      />
      <div 
        className="blob" 
        style={{ 
          width: "500px", 
          height: "500px", 
          bottom: "-100px", 
          right: "-100px", 
          background: "radial-gradient(circle, rgba(123,97,255,0.2) 0%, transparent 70%)",
          animationDelay: "-5s"
        }} 
      />
      <div 
        className="blob" 
        style={{ 
          width: "400px", 
          height: "400px", 
          top: "40%", 
          left: "60%", 
          background: "radial-gradient(circle, rgba(34,197,94,0.1) 0%, transparent 70%)",
          animationDelay: "-10s"
        }} 
      />
    </div>
  );
}
