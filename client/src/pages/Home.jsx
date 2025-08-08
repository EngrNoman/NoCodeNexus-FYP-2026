import React from 'react';
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import FeaturesSection from "../components/FeaturesSection";
import AudienceSection from "../components/AudienceSection";
import About from '../components/About';
import HelpSection from '../components/HelpSection';
import ContactUs from '../components/Contactus';
import Footer from '../components/Footer';

const Home = () => {
  
  return (
    <div className="font-sans">
      <Header/>
      <HeroSection />
      <FeaturesSection />
      <AudienceSection />
      <About/>
      <HelpSection/>
      <ContactUs/>
      <Footer/>
    </div>
  );
};

export default Home;
