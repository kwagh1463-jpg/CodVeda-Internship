
import { useDeveloper } from "../context/DeveloperContext";
import { useState, useEffect } from "react";
import {
  fetchDeveloper,
  searchDevelopers
} from "../services/githubApi";

import "./Home.css";

function Home() {
  const [username, setUsername] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const {
    selectedDeveloper: developer,
    setSelectedDeveloper: setDeveloper
  } = useDeveloper();

  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [suggestionLoading, setSuggestionLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchError, setSearchError] = useState("");

  // Search multiple developers with debounce
  useEffect(() => {
    const query = searchQuery.trim();

    if (query.length < 2) {
      setSearchResults([]);
      setSearchError("");
      setSuggestionLoading(false);
      return;
    }

    let cancelled = false;

    const timer = setTimeout(async () => {
      setSuggestionLoading(true);
      setSearchError("");

      try {
        const results = await searchDevelopers(query);

        if (!cancelled) {
          setSearchResults(results);
        }
      } catch (err) {
        if (!cancelled) {
          setSearchResults([]);
          setSearchError(err.message);
        }
      } finally {
        if (!cancelled) {
          setSuggestionLoading(false);
        }
      }
    }, 500);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [searchQuery]);

  // Search button keeps multiple matching users visible
  const handleSearch = async (event) => {
    event.preventDefault();

    const query = username.trim();

    if (query.length < 2) {
      setSearchError("Enter at least 2 characters to search.");
      setSearchResults([]);
      return;
    }

    setSearchQuery(query);
    setSuggestionLoading(true);
    setSearchError("");
    setError("");

    try {
      const results = await searchDevelopers(query);
      setSearchResults(results);
    } catch (err) {
      setSearchResults([]);
      setSearchError(err.message);
    } finally {
      setSuggestionLoading(false);
    }
  };

  // Select a developer without clearing search results
  const handleSelectDeveloper = async (login) => {
    setUsername(login);
    setError("");
    setLoading(true);

    try {
      const data = await fetchDeveloper(login);
      setDeveloper(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home-page" id="top">

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-container">

          <div className="hero-content">

            <div className="hero-tag">
              <span className="tag-dot"></span>
              THE DEVELOPER DISCOVERY PLATFORM
            </div>

            <h1>
              Discover the people
              <br />
              behind the <span>code.</span>
            </h1>

            <p className="hero-description">
              Explore GitHub developers, discover their work,
              and find inspiration from a global community
              of creators and problem solvers.
            </p>

            <form className="search-box" onSubmit={handleSearch}>
              <span className="search-icon">⌕</span>

              <input
                type="text"
                placeholder="Search developers (e.g. react, python)..."
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setSearchQuery(e.target.value);
                  setError("");
                  setSearchError("");
                }}
              />

              <button type="submit" disabled={suggestionLoading}>
                {suggestionLoading ? "Searching..." : "Explore Developers"}
                <span>↗</span>
              </button>
            </form>

            <div className="hero-note">
              <span>⌘</span>
              Powered by GitHub's public API
              <span className="note-divider"></span>
              Free developer discovery
            </div>

            <div className="hero-trust">
              <div className="trust-avatars">
                <span>G</span>
                <span>R</span>
                <span>D</span>
              </div>

              <p>
                Discover developers.
                <strong> Get inspired.</strong>
              </p>
            </div>

          </div>

          {/* CREATIVE HERO VISUAL */}
          <div className="hero-visual">

            <div className="hero-orbit orbit-one"></div>
            <div className="hero-orbit orbit-two"></div>
            <div className="hero-glow"></div>

            <div className="code-window">

              <div className="window-header">
                <div className="window-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <span>developer.js</span>
                <span className="window-status">● LIVE</span>
              </div>

              <div className="code-content">
                <p><span className="code-purple">const</span> developer = {"{"}</p>
                <p className="code-indent">
                  name: <span className="code-green">"Creative Mind"</span>,
                </p>
                <p className="code-indent">
                  passion: <span className="code-green">"Building"</span>,
                </p>
                <p className="code-indent">
                  skills: [
                </p>
                <p className="code-indent code-more">
                  <span className="code-yellow">"React"</span>,
                  <span className="code-yellow">"JavaScript"</span>
                </p>
                <p className="code-indent">],</p>
                <p className="code-indent">
                  status: <span className="code-green">"Always Learning"</span>
                </p>
                <p>{"};"}</p>
                <p className="code-comment">
                  // Great things start with curiosity.
                </p>
              </div>

              <div className="window-footer">
                <span>DEVCONNECT</span>
                <span>BUILD • EXPLORE • CONNECT</span>
              </div>

            </div>

            <div className="floating-chip chip-top">
              <span>✦</span> Open Source
            </div>

            <div className="floating-chip chip-bottom">
              <span>⌘</span> Developer Network
            </div>

          </div>
        </div>
      </section>

      {/* MULTIPLE SEARCH RESULTS */}
      {(suggestionLoading || searchError || searchResults.length > 0) && (
        <section className="suggestions-section">

          <div className="suggestions-heading">
            <div>
              <span className="section-eyebrow">SEARCH DISCOVERY</span>
              <h2>Matching developers</h2>
            </div>

            {suggestionLoading && (
              <span className="suggestion-status">
                Searching GitHub...
              </span>
            )}
          </div>

          {searchError && (
            <p className="error-message">{searchError}</p>
          )}

          {searchResults.length > 0 && (
            <div className="suggestions-grid">

              {searchResults.map((user) => (
                <button
                  type="button"
                  className={`suggestion-card ${
                    developer?.login === user.login ? "selected" : ""
                  }`}
                  key={user.id}
                  onClick={() => handleSelectDeveloper(user.login)}
                >
                  <img src={user.avatar_url} alt={user.login} />

                  <span className="suggestion-username">
                    {user.login}
                  </span>

                  <small>
                    {developer?.login === user.login
                      ? "✓ Selected"
                      : "View profile ↗"}
                  </small>
                </button>
              ))}

            </div>
          )}

        </section>
      )}

      {/* PROFILE LOADING AND ERROR */}
      {loading && (
        <div className="status-message">
          <span className="loading-spinner"></span>
          Loading developer profile...
        </div>
      )}

      {error && (
        <p className="error-message">{error}</p>
      )}

      {/* SELECTED DEVELOPER PROFILE */}
      {developer && (
        <section className="developer-section">

          <div className="profile-heading">
            <span className="section-eyebrow">DEVELOPER SPOTLIGHT</span>
            <h2>Meet the developer.</h2>
          </div>

          <div className="developer-card">

            <div className="profile-top">
              <span className="profile-badge">GITHUB PROFILE</span>
              <span className="profile-online">
                <span></span> PUBLIC PROFILE
              </span>
            </div>

            <img
              src={developer.avatar_url}
              alt={developer.login}
              className="developer-avatar"
            />

            <h2>{developer.name || developer.login}</h2>

            <p className="developer-username">
              @{developer.login}
            </p>

            <p className="developer-bio">
              {developer.bio || "This developer hasn't added a bio yet."}
            </p>

            {developer.location && (
              <p className="developer-location">
                <span>⌖</span> {developer.location}
              </p>
            )}

            <div className="developer-stats">
              <div>
                <strong>{developer.public_repos}</strong>
                <span>Repositories</span>
              </div>

              <div>
                <strong>{developer.followers}</strong>
                <span>Followers</span>
              </div>

              <div>
                <strong>{developer.following}</strong>
                <span>Following</span>
              </div>
            </div>

            <a
              href={developer.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="github-profile-button"
            >
              View GitHub Profile <span>↗</span>
            </a>

          </div>
        </section>
      )}

      {/* FEATURES SECTION */}
      <section className="features-section">

        <div className="features-heading">
          <span className="section-eyebrow">WHY DEVCONNECT</span>
          <h2>
            A world of developers.
            <span> One discovery away.</span>
          </h2>
          <p>
            Everything you need to explore the people and projects
            shaping the developer community.
          </p>
        </div>

        <div className="feature-grid">

          <div className="feature-card">
            <div className="feature-top">
              <span className="feature-number">01</span>
              <span className="feature-icon">⌕</span>
            </div>
            <h3>Discover Developers</h3>
            <p>
              Find developers around the world using GitHub
              username search and live suggestions.
            </p>
            <span className="feature-arrow">↗</span>
          </div>

          <div className="feature-card">
            <div className="feature-top">
              <span className="feature-number">02</span>
              <span className="feature-icon">{"</>"}</span>
            </div>
            <h3>Explore Their Work</h3>
            <p>
              Learn about developer profiles, public repositories,
              followers and other profile details.
            </p>
            <span className="feature-arrow">↗</span>
          </div>

          <div className="feature-card">
            <div className="feature-top">
              <span className="feature-number">03</span>
              <span className="feature-icon">✧</span>
            </div>
            <h3>Connect Globally</h3>
            <p>
              Get inspired by developers, their journeys
              and the projects they share.
            </p>
            <span className="feature-arrow">↗</span>
          </div>

        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="home-cta">
        <span className="section-eyebrow">
          YOUR NEXT DISCOVERY STARTS HERE
        </span>

        <h2>
          Keep exploring.
          <span> Keep building.</span>
        </h2>

        <p>
          Every developer has a story. Find one that inspires yours.
        </p>

        <a
          href="#top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Explore Developers <span>↑</span>
        </a>
      </section>

    </div>
  );
}

export default Home;
