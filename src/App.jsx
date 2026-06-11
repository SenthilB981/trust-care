import './App.css';
import React, { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import AboutUs from './components/AboutUs.jsx';
import Plans from './components/Plans.jsx';
import Features from './components/Features.jsx';
import CTA from './components/CTA.jsx';
import Footer from './components/Footer.jsx';
import QuoteModal from './components/QuoteModal.jsx';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalInsuranceType, setModalInsuranceType] = useState('');

  const openQuoteModal = (insuranceType = '') => {
    setModalInsuranceType(insuranceType);
    setIsModalOpen(true);
  };

  const closeQuoteModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <Navbar onGetQuote={() => openQuoteModal()} />
      <main>
        <Hero />
        <AboutUs />
        <Plans onGetQuote={(type) => openQuoteModal(type)} />
        <Features />
        <CTA onGetQuote={() => openQuoteModal()} />
      </main>
      <Footer />
      <QuoteModal
        isOpen={isModalOpen}
        onClose={closeQuoteModal}
        initialInsuranceType={modalInsuranceType}
      />
    </>
  );
}

export default App;
