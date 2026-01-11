import React from "react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <h2 className="footer-logo">MASKA</h2>
        
        <div className="footer-links">
          <span className="f-link">Instagram</span>
          <span className="f-link">Twitter</span>
          <span className="f-link">Support</span>
          <span className="f-link">Privacy</span>
        </div>

        <p className="footer-copy">
          © 2025 Maska Butters Inc. All rights reserved. <br/>
          Made with 🥜 and ❤️ in India.
        </p>
      </div>
    </footer>
  );
}