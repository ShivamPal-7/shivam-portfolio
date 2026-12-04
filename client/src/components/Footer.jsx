import { profile } from '../data.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          &copy; {new Date().getFullYear()} {profile.name}
        </p>
        <p>Built with React, Express and MongoDB.</p>
      </div>
    </footer>
  );
}
