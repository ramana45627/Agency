

import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

function Icons() {
  return (
    <div style={styles.wrapper}>
      <h1 style={styles.heading}>Connect Me</h1>
      <div style={styles.container}>
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noreferrer"
          style={styles.icon}
        >
          <FaFacebook />
        </a>
        <a
          href="https://twitter.com"
          target="_blank"
          rel="noreferrer"
          style={styles.icon}
        >
          <FaTwitter />
        </a>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          style={styles.icon}
        >
          <FaInstagram />
        </a>
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noreferrer"
          style={styles.icon}
        >
          <FaLinkedin />
        </a>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    textAlign: "center",
    marginTop: "20px",
  },
  
  heading: {
    marginBottom: "20px",
    color: "#333",
  },
  container: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
  },
  icon: {
    fontSize: "28px",
    color: "yellow",
    textDecoration: "none",
    transition: "transform 0.2s ease-in-out, color 0.2s ease-in-out",
  },
};

styles.icon[":hover"] = {
  transform: "scale(1.2)",
  color: "orange",
};

export default Icons;
