import React from 'react'
import { Link } from 'react-router-dom'

export default function About() {
  return (
    <section className="about-section">
      <div className="about-box">
        <div className="about-content">
          <div className="about-header">
            <div className="about-photo">
              <img src="/images/images/image q.png" alt="Shean Anika Rojo Javier" />
            </div>
            <div className="about-text">
              <h2>About Me</h2>
              <p>
                I’m Shean Anika Rojo Javier from Bombon, Camarines Sur. I’m a 2nd-year Bachelor of Science in Information Technology student. My studies focus on how technology drives business operations, system management, and digital communication.
              </p>
            </div>
          </div>
          <div className="skills-container">
            <div className="skills-section">
              <div className="skills-card">
                <h3>Skills</h3>
                <ul>
                  <li>Uses Microsoft Office (Word, Excel, PowerPoint)</li>
                  <li>Makes simple designs in Canva and Figma</li>
                  <li>Manages basic Facebook content</li>
                  <li>Organizes files and reports</li>
                  <li>Can communicate and work on tasks alone</li>
                  <li>Willing to learn new tools</li>
                </ul>
              </div>
            </div>
            <div className="web-skills-section">
              <div className="web-skills-card">
                <h3>Web Skills</h3>
                <ul>
                <li>Basic knowledge of HTML, CSS, and JavaScript</li>
                <li>Interested in web development and system design</li>
                <li>Aims to build user-friendly and organized web pages</li>
              </ul>
              <p className="cert">Certification:
                <br />Microsoft Office Specialist – Word Associate (Microsoft 365 Apps)
                <br />Issued: January 24, 2025
              </p>
            </div>
          </div>
        </div>
        </div>
      </div>
      <div className="contact-section">
        <Link to="/contact" className="contact-btn">Contact Me →</Link>
      </div>
    </section>
  )
}
