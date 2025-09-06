import React from "react";
import "./App.css";

function About() {
  return (
    <section className="about">
      <div className="about-container">
        
        <div className="about-text">
          <h2>About Us</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
            Quisquam excepturi molestias minus. Velit distinctio impedit 
            voluptatem nulla hic.
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
            Quas eveniet deserunt corporis.
          </p>
          <button className="btn-green">Our Works</button>
        </div>

    
        <div className="about-image">
          <img 
            src="https://www.shutterstock.com/image-photo/happy-college-student-during-lecture-600nw-2345710741.jpg" 
            alt="office" 
          />
        </div>

        <div className="about-skills">
          <h3>Our expertise and skills</h3>
          <div className="skill">
            <p>Web Design</p>
            <div className="progress"><div style={{width: "95%"}}></div></div>
          </div>
          <div className="skill">
            <p>WordPress</p>
            <div className="progress"><div style={{width: "85%"}}></div></div>
          </div>
          <div className="skill">
            <p>Bootstrap 98%</p>
            <div className="progress"><div style={{width: "92%"}}></div></div>
          </div>
          <div className="skill">
            <p>jQuery</p>
            <div className="progress"><div style={{width: "83%"}}></div></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
