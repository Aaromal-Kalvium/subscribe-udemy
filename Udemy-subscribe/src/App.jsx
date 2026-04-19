import React from 'react';
import Navbar from './components/Navbar';
import StickyNavbar from './components/StickyNavbar'; // <-- Import it here
import Hero from './components/Hero';
import Stats from './components/Stats';
import TrustedCompanies from './components/TrustedCompanies'; // <-- Import the new component
import Features from './components/Features';
import Tabs from './components/CourseTabs/Tabs';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import './App.css';

function App() {
  return (
    <div className="udemy-app-container">
      <Navbar /> 
      <StickyNavbar /> {/* <-- Drop it here */}
      
      <main>
        <Hero />
        <Stats />     
        <TrustedCompanies /> {/* <-- Add it right here */}
        <Features />  
        <Tabs />
        <Pricing />
        <FAQ />
      </main>
    </div>
  );
}

export default App;