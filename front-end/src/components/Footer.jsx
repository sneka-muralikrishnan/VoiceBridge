import React from 'react';
import './css folder/Footer.css'; // Ensure the correct path to Footer.css

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <p>&copy; Project@2026 📅</p>
        <div className="contact-info">
          <p>Email: <a href="mailto:mgsneka@gmail.com">sneka@gmail.com</a>, <a href="mailto:mariajoanna@gmail.com">mariajoanna@gmail.com</a> ✉️</p>
          <p>Phone: <a href="tel:+1234567890">+1234567890</a>, <a href="tel:+0987654321">+0987654321</a> 📞</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
