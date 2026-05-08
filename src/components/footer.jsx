import React from 'react'
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import './footer.css';

function footer() {
  return (
    <footer className="footer">
        <div className="container">

            <div classname="footer-left">
                <h2 classname="footer-logo">Portfolio</h2>

                <p classname="footer-description">Full-Stack Developer & Creative Problem Solver. Building innovative
            web solutions with modern technologies.</p>

                <div className="footer-icons">
                  <a href="#" className="footer-icon">
                   <FaGithub />
                  </a>
                  <a href="#" className="footer-icon">
                   <FaLinkedin />
                  </a>
                  <a href="#" className="footer-icon">
                   <FaTwitter />
                  </a>
                  <a href="#" className="footer-icon">
                   <MdEmail />
                  </a>
                </div>

            </div>

            <div className="footer-right">
              <h3 className="footer-contact-title">Contact</h3>

              <p className="footer-contact-text">john.doe@example.com</p>
              <p className="footer-contact-text">+1 (555) 123-4567</p>
              <p className="footer-contact-text">San Francisco, CA</p>
            </div>
        </div>

        <hr className="footer-line" />

        <p className="footer-bottom-text">
        © 2026 Portfolio. All rights reserved.
        </p>
    </footer>
  )
}

export default footer;