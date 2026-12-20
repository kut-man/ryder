import {
  FaEnvelope,
  FaFacebook,
  FaInstagram,
  FaPhone,
  FaPinterest,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-col footer-copyright">
        <p className="copyright">
          © {new Date().getFullYear()} by Kutman Eshenkulov. <br />
          RYDER Store Demo
        </p>
      </div>
      <div className="footer-col">
        <h5>Call</h5>
        <a href="tel:+996500225119" aria-label="Call">
          <FaPhone />
        </a>
      </div>
      <div className="footer-col">
        <h5>Write</h5>
        <a href="mailto:kutman.eshenkulov@alatoo.edu.kg" aria-label="Email">
          <FaEnvelope />
        </a>
      </div>
      <div className="footer-col footer-social">
        <h5>Follow</h5>
        <ul className="footer-social-list">
          <li>
            <a
              href="https://www.instagram.com/_.kutman/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.pinterest.com/kutmanesenkulov/_saved/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pinterest"
            >
              <FaPinterest />
            </a>
            <a
              href="https://www.facebook.com/kutman.eshenkulov.50/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FaFacebook />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
