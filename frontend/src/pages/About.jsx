

import "./About.css";

function About() {
  return (
    <section className="about-container">
      <div className="about-card">
        <span className="about-tag">About Our Platform</span>

        <h1>
          About <span>CivicFix</span>
        </h1>

        <p>
          CivicFix is a digital platform that helps citizens
          report local problems and track their resolution.
          Our goal is to connect citizens with authorities
          and make communities cleaner, safer, and better.
        </p>

        <div className="about-features">
          <div>
            <h3>Report</h3>
            <p>Submit complaints about local issues.</p>
          </div>

          <div>
            <h3>Track</h3>
            <p>Monitor the progress of your complaints.</p>
          </div>

          <div>
            <h3>Improve</h3>
            <p>Help build better communities together.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
