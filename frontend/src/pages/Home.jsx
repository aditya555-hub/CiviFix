
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <section className="hero">

      <div className="hero-content">

        <span className="hero-tag">
          Building Better Communities Together
        </span>

        <h1>
          Make Your City <span>Better</span>
        </h1>

        <h2>Welcome to CivicFix</h2>

        <p>
          Report local problems, track complaints,
          and help make your community cleaner,
          safer and better for everyone.
        </p>

        <div className="hero-buttons">
          <Link to="/report" className="hero-btn">
            Report an Issue
          </Link>

          <Link to="/about" className="hero-secondary-btn">
            Learn More
          </Link>
        </div>

        <div className="hero-features">
          <div>
            <h3>01</h3>
            <p>Report Issues</p>
          </div>

          <div>
            <h3>02</h3>
            <p>Track Progress</p>
          </div>

          <div>
            <h3>03</h3>
            <p>Improve Your City</p>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Home;
