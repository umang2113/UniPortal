import React from "react";

export default function Footer() {
  return (
    <footer className="footer-sec">
      <div className="container">
        <div className="footer-nav">
          <a href="#universities-grid">Directory Grid</a>
          <a
            href="https://cuetug.ntaonline.in/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Official CUET UG
          </a>
          <a
            href="https://pgcuet.samarth.ac.in/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Official CUET PG
          </a>
          <a
            href="https://www.ugc.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
          >
            UGC Official
          </a>
        </div>
        <p>&copy; 2026 UniPortal Hub. Made to assist aspiring students across India.</p>
        <div className="disclaimer">
          <strong>Disclaimer:</strong> This portal is for informational purposes
          only. The official dates, entrance criteria, and registration links are
          subject to change. Candidates are strongly advised to check the
          official NTA, JEE, NIMCET, and respective university portals regularly
          for updates.
        </div>
      </div>
    </footer>
  );
}
