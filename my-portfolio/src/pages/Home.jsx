import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
     <section className="hero">
      <div className="header-title">
        Information Technology Student | Administrative Support | Microsoft Word Certified
      </div>

      <div className="hero-content">
        <div className="content-box">
          <p className="intro">
            I'm an IT student at <strong>Naga College Foundation</strong> with experience in both technology
            and administration. I enjoy working with digital tools, managing online content, and creating
            organized systems that improve productivity.
            <br/>
            <br/>
            My goal is to apply my IT skills in real-world tasks that combine technology, design, and
            communication.
          </p>

          <div className="learn-more-container">
            <Link to="/about" className="learn-more-btn">
              Learn More <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
