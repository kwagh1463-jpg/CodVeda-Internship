import "./About.css";

function About() {
  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero container">
        <div className="about-hero-content">
          <span className="about-eyebrow">
            THE DEVELOPER COMMUNITY
          </span>

          <h1>
            Where Developers
            <span> Connect.</span>
          </h1>

          <p>
            Discover talented developers, explore their work,
            and find inspiration from the global developer
            community — all in one place.
          </p>

          <a href="/" className="about-cta">
            Explore Developers <span>↗</span>
          </a>
        </div>

        <div className="about-visual">
          <div className="visual-glow"></div>
          <div className="visual-circle circle-one"></div>
          <div className="visual-circle circle-two"></div>

          <div className="visual-card">
            <div className="visual-card-top">
              <span className="visual-dot"></span>
              <span>DEVCONNECT / DISCOVER</span>
            </div>

            <div className="visual-symbol">
              {"</>"}
            </div>

            <h3>Build. Explore. Connect.</h3>
            <p>A world of developers awaits.</p>

            <div className="visual-line"></div>

            <div className="visual-bottom">
              <span>DEVELOPER NETWORK</span>
              <span>● ONLINE</span>
            </div>
          </div>
        </div>
      </section>

      {/* About Story */}
      <section className="about-story container">
        <div className="story-label">01 / OUR PURPOSE</div>

        <div className="story-content">
          <h2>
            More than a search.
            <span> A place to discover.</span>
          </h2>

          <p>
            DevConnect makes exploring the developer community
            simple. Powered by the GitHub API, it brings developer
            profiles and public repository information into one
            easy-to-use experience.
          </p>
        </div>
      </section>

      {/* Discovery Features */}
      <section className="about-discovery container">
        <div className="section-heading">
          <span>02 / THE EXPERIENCE</span>
          <h2>Discover what matters.</h2>
        </div>

        <div className="discovery-list">
          <div className="discovery-item">
            <span className="discovery-number">01</span>
            <div>
              <h3>Find Developers</h3>
              <p>
                Search GitHub and discover developer profiles
                with ease.
              </p>
            </div>
            <span className="discovery-arrow">↗</span>
          </div>

          <div className="discovery-item">
            <span className="discovery-number">02</span>
            <div>
              <h3>Explore Their Work</h3>
              <p>
                View public repositories and important
                developer information.
              </p>
            </div>
            <span className="discovery-arrow">↗</span>
          </div>

          <div className="discovery-item">
            <span className="discovery-number">03</span>
            <div>
              <h3>Stay Connected</h3>
              <p>
                Keep your selected developer accessible
                throughout your experience.
              </p>
            </div>
            <span className="discovery-arrow">↗</span>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="about-tech container">
        <div className="tech-heading">
          <span>03 / UNDER THE HOOD</span>
          <h2>Built with modern technology.</h2>
          <p>
            A responsive frontend experience powered by
            React and the GitHub REST API.
          </p>
        </div>

        <div className="tech-list">
          <span>React.js</span>
          <span>JavaScript</span>
          <span>React Router</span>
          <span>Context API</span>
          <span>GitHub REST API</span>
          <span>CSS3</span>
        </div>
      </section>

      {/* Final CTA */}
      <section className="about-final container">
        <span>YOUR NEXT DISCOVERY STARTS HERE</span>
        <h2>
          Ready to explore
          <span> the developer world?</span>
        </h2>

        <a href="/" className="about-cta">
          Start Exploring <span>↗</span>
        </a>
      </section>

    </div>
  );
}

export default About;