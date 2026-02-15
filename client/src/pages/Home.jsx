import React from 'react';
import Header from "../components/landingpage/Header";
import HeroSection from "../components/landingpage/HeroSection";
import FeaturesSection from "../components/landingpage/FeaturesSection";
import AudienceSection from "../components/landingpage/AudienceSection";
import HelpSection from '../components/landingpage/HelpSection';
import Footer from '../components/landingpage/Footer';

const Home = () => {
  
  return (
    <div className="font-sans">
      <Header/>
      <HeroSection />
      <FeaturesSection />
      <AudienceSection />
      <HelpSection/>
      <Footer/>
    </div>
  );
};

export default Home;
