import React from 'react';
import '../styles/FixSection.css';

function FixSection() {
  return (
    <div className="fix-section">
      <h2>Fix DBT Mapping Issues</h2>
      
      <div className="fix-steps">
        <div className="fix-step-card">
          <div className="step-icon">📋</div>
          <h3>Documents to Bring</h3>
          <ul className="document-list">
            <li>
              <span className="doc-icon">🆔</span>
              Original Aadhaar card
            </li>
            <li>
              <span className="doc-icon">📖</span>
              Bank passbook/statement of desired account
            </li>
            <li>
              <span className="doc-icon">📱</span>
              Active mobile number (for OTP)
            </li>
            <li>
              <span className="doc-icon">📄</span>
              Filled consent form (Annexure-I)
            </li>
          </ul>
        </div>

        <div className="fix-step-card">
          <div className="step-icon">🏦</div>
          <h3>At the Bank Branch</h3>
          <ol className="process-list">
            <li>Go to your preferred bank branch</li>
            <li>Ask for "NPCI Aadhaar Seeding consent form"</li>
            <li>Tell them: "I want this account set as my primary DBT account"</li>
            <li>Fill the form and submit with documents</li>
            <li>Get acknowledgment receipt</li>
          </ol>
        </div>

        <div className="fix-step-card">
          <div className="step-icon">⏱️</div>
          <h3>After Submission</h3>
          <ul className="timeline-list">
            <li>Bank will update NPCI mapping within 2-3 working days</li>
            <li>Check UIDAI status again after 3 days</li>
            <li>New bank should appear as mapped account</li>
            <li>Your scholarships will now come to this account</li>
          </ul>
        </div>
      </div>

      <div className="warning-box">
        <div className="warning-header">
          <span className="warning-icon">⚠️</span>
          <h3>Important Notes</h3>
        </div>
        <ul>
          <li>Only ONE account can be DBT-enabled at a time</li>
          <li>Changing mapping takes 2-3 working days</li>
          <li>Keep your Aadhaar-registered mobile number active</li>
          <li>Inform your scholarship office about account changes</li>
        </ul>
      </div>

      <div className="help-box">
        <h3>Need Help?</h3>
        <div className="help-contacts">
          <div className="contact-item">
            <span className="contact-icon">📞</span>
            <div>
              <strong>UIDAI Helpline:</strong>
              <p>1947 (Toll Free)</p>
            </div>
          </div>
          <div className="contact-item">
            <span className="contact-icon">🏢</span>
            <div>
              <strong>Local Support:</strong>
              <p>Contact your District Education Officer</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FixSection;
