import './Footer.css';
const lastUpdated = import.meta.env.VITE_LAST_UPDATED ?? 'February 2026';

const Footer = () => {
  return (
    <footer className="app-footer" role="contentinfo">
      <div className="container">
        <p>Coded by <a href="https://LeoLinkDev.Github.io/LeoGurdian-Portfolio-React/" target="_blank" rel="noopener noreferrer">
        Leo Gurdian</a> using React 19/Vite, Express/Node.js, HTML, CSS, JavaScript. February 2026.
        </p>
        <p>Last updated: {lastUpdated}.</p>
      </div>
    </footer>
  );
};

export default Footer;
