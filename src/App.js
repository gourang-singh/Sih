import React, { useState } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import LearnSection from './components/LearnSection';
import CheckSection from './components/CheckSection';
import FixSection from './components/FixSection';
import OutreachSection from './components/OutreachSection';
import Footer from './components/Footer';
import './styles/App.css';

function App() {
  const [activeTab, setActiveTab] = useState('learn');
  const [language, setLanguage] = useState('en');

  return (
    <div className="app-container">
      <Header language={language} setLanguage={setLanguage} />
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="main-content">
        {activeTab === 'learn' && <LearnSection />}
        {activeTab === 'check' && <CheckSection />}
        {activeTab === 'fix' && <FixSection />}
        {activeTab === 'outreach' && <OutreachSection />}
      </main>
      <Footer />
    </div>
  );
}

export default App;
