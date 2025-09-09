import React from 'react';
import '../styles/Navigation.css';

function Navigation({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'learn', label: 'Learn the Difference', icon: '📚' },
    { id: 'check', label: 'Check DBT Status', icon: '✅' },
    { id: 'fix', label: 'Fix Issues', icon: '🔧' },
    { id: 'outreach', label: 'Outreach Tools', icon: '📢' }
  ];

  return (
    <nav className="navigation">
      {tabs.map(tab => (
        <button
          key={tab.id}
          className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
          onClick={() => setActiveTab(tab.id)}
        >
          <span className="nav-icon">{tab.icon}</span>
          <span className="nav-label">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
}

export default Navigation;
