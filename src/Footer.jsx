import React from "react";

function Footer() {
  return (
    <footer style={styles.footer}>
      <p>© 2025 My Website | All Rights Reserved</p>
      <div style={styles.links}>
        <a href="#hero" style={styles.link}>Home</a>
        <a href="#about" style={styles.link}>About</a>
        <a href="#services" style={styles.link}>Services</a>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: "#222",
    color: "#fff",
    textAlign: "center",
    padding: "20px 10px",
    marginTop: "40px",
  },
  links: {
    marginTop: "10px",
  },
  link: {
    color: "yellow",
    margin: "0 10px",
    textDecoration: "none",
  },
};

export default Footer;
