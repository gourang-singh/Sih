import React from 'react';
import '../styles/Header.css';

function Header({ language, setLanguage }) {
  return (
    <header className="app-header">
      <div className="header-content">
        <h1>DBT Enablement Helper</h1>
        <p>For SC Pre & Post-Matric Scholarship Recipients</p>
      </div>
      <LanguageSelector language={language} setLanguage={setLanguage} />
    </header>
  );
}

function LanguageSelector({ language, setLanguage }) {
  return (
    <select 
      value={language} 
      onChange={(e) => setLanguage(e.target.value)}
      className="language-selector"
    >
      <option value="en">English</option>
      <option value="hi">हिन्दी</option>
      {/* <option value="te">తెలుగు</option>
      <option value="ta">தமிழ்</option>
      <option value="bn">বাংলা</option> */}
    </select>
  );
}

export default Header;
