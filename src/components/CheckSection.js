import React, { useState } from 'react';

const UIDAI_BANK_SEEDING_URL = "https://myaadhaar.uidai.gov.in/bank-seeding-status";


const submitConfirmation = async (data) => {
 
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Mock submission:', data);
      resolve({ success: true, id: 'mock_id_' + Date.now() });
    }, 1000);
  });
};

function CheckSection() {
  const [formData, setFormData] = useState({
    consent: false,
    bankObserved: '',
    isCorrectBank: null
  });
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!formData.consent) {
      setStatus('Please provide consent to save your response');
      return;
    }
    if (!formData.bankObserved.trim()) {
      setStatus('Please enter the bank name from UIDAI page');
      return;
    }
    if (formData.isCorrectBank === null) {
      setStatus('Please confirm if this is your intended account');
      return;
    }

    setLoading(true);
    try {
      await submitConfirmation({
        consent: formData.consent,
        bankNameObserved: formData.bankObserved.trim(),
        intendedBankMatch: formData.isCorrectBank
      });

      setStatus('✅ Response saved successfully!');
      if (!formData.isCorrectBank) {
        setTimeout(() => setStatus('❗ Please see the "Fix Issues" tab for next steps'), 3000);
      }
    } catch (error) {
      setStatus('❌ Failed to save. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="section">
      <h2>Check Your DBT Status</h2>
      
      <div className="step-card">
        <h3>Step 1: Open Official UIDAI Page</h3>
        <p>Click below to check which bank account is mapped for DBT in your name:</p>
        <button 
          className="primary-btn"
          onClick={() => window.open(UIDAI_BANK_SEEDING_URL, '_blank')}
        >
          🔗 Open UIDAI Bank Seeding Status
        </button>
        <p className="hint">
          💡 You'll need your Aadhaar number and OTP from registered mobile
        </p>
      </div>

      <div className="step-card">
        <h3>Step 2: Confirm What You Saw</h3>
        <div className="form-group">
          <label>
            <input 
              type="checkbox" 
              checked={formData.consent}
              onChange={(e) => setFormData({...formData, consent: e.target.checked})}
            />
            I consent to save this information (no Aadhaar data stored)
          </label>
        </div>

        <div className="form-group">
          <label>Bank name shown on UIDAI page:</label>
          <input
            type="text"
            placeholder="e.g., State Bank of India"
            value={formData.bankObserved}
            onChange={(e) => setFormData({...formData, bankObserved: e.target.value})}
          />
        </div>

        <div className="form-group">
          <label>Is this the bank account where you want scholarships?</label>
          <div className="radio-group">
            <label>
              <input 
                type="radio" 
                name="correctBank" 
                onChange={() => setFormData({...formData, isCorrectBank: true})}
              />
              ✅ Yes, this is correct
            </label>
            <label>
              <input 
                type="radio" 
                name="correctBank" 
                onChange={() => setFormData({...formData, isCorrectBank: false})}
              />
              ❌ No, I need to change this
            </label>
          </div>
        </div>

        <button 
          className="primary-btn"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? 'Saving...' : 'Save My Response'}
        </button>
        
        {status && (
          <div className={`status-message ${status.includes('✅') ? 'success' : 'error'}`}>
            {status}
          </div>
        )}
      </div>
    </div>
  );
}

export default CheckSection;
