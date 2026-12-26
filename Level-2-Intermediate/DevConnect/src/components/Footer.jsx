
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <h3 className="footer-logo">
          Dev<span>Connect</span>
        </h3>

        <p>
          Explore developers. Connect with the community.
        </p>

        <div className="footer-bottom">
          © {new Date().getFullYear()} DevConnect. Built with React.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
