import React from "react";
import "./App.css";

function Hero() {
  return (
    <div className="hero">
      
      <div className="navbar">
        <h2 className="logo">Mighty.</h2>
        <div className="menu-icons">
          <span className="icon">☰</span>
          <span className="icon">⋮</span>
        </div>
      </div>

    
      <div className="hero-content">
        <h1>Mighty Web Design Agency</h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
          Soluta veritatis in tenetur doloremque, maiores doloribus officia iste. Dolores.
        </p>
        <button className="hero-btn">Contact Us</button>
      </div>
    </div>
  );
}

export default Hero;
