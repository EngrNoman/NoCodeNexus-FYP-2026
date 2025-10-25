import React from 'react';
import Header from "../components/landingpage/Header";
import HeroSection from "../components/landingpage/HeroSection";
import FeaturesSection from "../components/landingpage/FeaturesSection";
import AudienceSection from "../components/landingpage/AudienceSection";
import About from '../components/landingpage/About';
import HelpSection from '../components/landingpage/HelpSection';
import ContactUs from '../components/landingpage/Contactus';
import Footer from '../components/landingpage/Footer';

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
