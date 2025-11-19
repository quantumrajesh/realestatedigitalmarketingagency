import React, { useState } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import CaseStudies from './pages/CaseStudies';
import Contact from './pages/Contact';
import GrowBot from './components/GrowBot';
import { Toaster } from 'react-hot-toast';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="min-h-screen bg-navy text-white selection:bg-primary selection:text-white">
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Layout>
        <GrowBot />
        <Toaster position="bottom-right" toastOptions={{
          style: {
            background: '#112240',
            color: '#fff',
            border: '1px solid #0056ff'
          }
        }}/>
      </div>
    </HashRouter>
  );
};

export default App;