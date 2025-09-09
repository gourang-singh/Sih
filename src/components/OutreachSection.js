import React, { useState } from 'react';
import '../styles/OutreachSection.css';

function OutreachSection() {
  const [eventData, setEventData] = useState({
    institutionType: 'school',
    eventType: 'assembly',
    expectedAttendees: '',
    date: ''
  });

  const handleDownload = (kitType) => {
    // Simulate download - in real app, this would download actual files
    alert(`Downloading ${kitType} kit... (This is a demo)`);
  };

  return (
    <div className="outreach-section">
      <h2>Outreach & Awareness Tools</h2>
      
      <div className="outreach-tools">
        <div className="tool-card">
          <div className="tool-icon">🏫</div>
          <h3>For School Committees</h3>
          <ul className="tool-list">
            <li>PowerPoint presentation (10 slides)</li>
            <li>Student awareness quiz (5 questions)</li>
            <li>Hands-on checking session guide</li>
            <li>Parent information leaflet</li>
          </ul>
          <button 
            className="download-btn"
            onClick={() => handleDownload('School')}
          >
            📥 Download School Kit
          </button>
        </div>

        <div className="tool-card">
          <div className="tool-icon">🏛️</div>
          <h3>For Gram Panchayats</h3>
          <ul className="tool-list">
            <li>Notice board poster templates</li>
            <li>QR code linking to this app</li>
            <li>Multi-language content</li>
            <li>Community meeting script</li>
          </ul>
          <button 
            className="download-btn"
            onClick={() => handleDownload('Gram Panchayat')}
          >
            📥 Download GP Kit
          </button>
        </div>

        <div className="tool-card">
          <div className="tool-icon">👥</div>
          <h3>For PTA Meetings</h3>
          <ul className="tool-list">
            <li>Parent education presentation</li>
            <li>Bank visit checklist</li>
            <li>Common problems & solutions</li>
            <li>Follow-up action plan</li>
          </ul>
          <button 
            className="download-btn"
            onClick={() => handleDownload('PTA')}
          >
            📥 Download PTA Kit
          </button>
        </div>
      </div>

      <div className="event-planner">
        <h3>Plan Awareness Event</h3>
        <div className="planner-form">
          <div className="form-row">
            <div className="form-group">
              <label>Institution Type:</label>
              <select 
                value={eventData.institutionType}
                onChange={(e) => setEventData({...eventData, institutionType: e.target.value})}
              >
                <option value="school">School</option>
                <option value="panchayat">Gram Panchayat</option>
                <option value="college">College</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>Event Type:</label>
              <select 
                value={eventData.eventType}
                onChange={(e) => setEventData({...eventData, eventType: e.target.value})}
              >
                <option value="assembly">Assembly</option>
                <option value="workshop">Workshop</option>
                <option value="pta">PTA Meeting</option>
                <option value="camp">Awareness Camp</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Expected Attendees:</label>
              <input
                type="number"
                placeholder="e.g., 50"
                value={eventData.expectedAttendees}
                onChange={(e) => setEventData({...eventData, expectedAttendees: e.target.value})}
              />
            </div>

            <div className="form-group">
              <label>Event Date:</label>
              <input
                type="date"
                value={eventData.date}
                onChange={(e) => setEventData({...eventData, date: e.target.value})}
              />
            </div>
          </div>
          
          <button className="generate-btn">
            ⚡ Generate Custom Materials
          </button>
        </div>
      </div>

      <div className="success-metrics">
        <h3>Track Your Impact</h3>
        <div className="metrics-grid">
          <div className="metric-card">
            <div className="metric-value">1,247</div>
            <div className="metric-label">Students Reached</div>
          </div>
          <div className="metric-card">
            <div className="metric-value">89%</div>
            <div className="metric-label">Correctly Mapped</div>
          </div>
          <div className="metric-card">
            <div className="metric-value">156</div>
            <div className="metric-label">Issues Fixed</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OutreachSection;
