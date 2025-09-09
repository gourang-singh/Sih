import React from 'react';
import '../styles/Footer.css';

function Footer() {
  return (
    <footer className="app-footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>Privacy & Security</h4>
          <p>🔒 No Aadhaar data is stored in this application</p>
          <p>✅ All checks happen on official government portals</p>
        </div>
        
        <div className="footer-section">
          <h4>Support</h4>
          <p>📞 For technical support: Contact your District Education Officer</p>
          <p>🏢 For scholarship queries: Contact Block Office</p>
        </div>
        
        <div className="footer-section">
          <h4>Quick Links</h4>
          <div className="quick-links">
            <a href="https://scholarships.gov.in" target="_blank" rel="noopener noreferrer">
              National Scholarship Portal
            </a>
            <a href="https://uidai.gov.in" target="_blank" rel="noopener noreferrer">
              UIDAI Official Site
            </a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2025 DBT Enablement Helper - Promoting Digital Financial Inclusion</p>
      </div>
    </footer>
  );
}

export default Footer;
