import React from 'react';
import '../styles/LearnSection.css';

function LearnSection() {
  return (
    <div className="learn-section">
      <h2>Understanding the Difference</h2>
      
      <div className="comparison-cards">
        <div className="comparison-card incorrect">
          <h3>❌ Aadhaar Linked (Not Enough)</h3>
          <ul>
            <li>Aadhaar used for KYC at bank</li>
            <li>Shows in bank records</li>
            <li><strong>Cannot receive DBT payments</strong></li>
            <li>Causes scholarship delays</li>
          </ul>
        </div>
        
        <div className="comparison-card correct">
          <h3>✅ DBT-Enabled (Required)</h3>
          <ul>
            <li>Aadhaar linked AND seeded in NPCI</li>
            <li>Account mapped for DBT transfers</li>
            <li><strong>Receives scholarship payments</strong></li>
            <li>No delays in disbursement</li>
          </ul>
        </div>
      </div>

      <div className="info-box">
        <h3>Key Facts for SC Students</h3>
        <ul>
          <li>Pre & Post-Matric scholarships are paid ONLY via DBT</li>
          <li>Both Central and State government amounts go to the same DBT-enabled account</li>
          <li>Only ONE bank account can be active for DBT at a time</li>
          <li>You can change which account receives DBT by visiting your bank</li>
        </ul>
      </div>

      <div className="process-flow">
        <h3>The Complete Process</h3>
        <div className="flow-steps">
          <div className="flow-step">
            <div className="step-number">1</div>
            <div className="step-content">
              <h4>Link Aadhaar</h4>
              <p>Visit bank with Aadhaar for KYC</p>
            </div>
          </div>
          <div className="flow-arrow">→</div>
          <div className="flow-step">
            <div className="step-number">2</div>
            <div className="step-content">
              <h4>Submit Consent</h4>
              <p>Fill NPCI seeding form</p>
            </div>
          </div>
          <div className="flow-arrow">→</div>
          <div className="flow-step">
            <div className="step-number">3</div>
            <div className="step-content">
              <h4>DBT Enabled</h4>
              <p>Account ready for scholarships</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LearnSection;
