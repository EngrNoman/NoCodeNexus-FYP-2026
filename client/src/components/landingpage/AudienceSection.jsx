import React from 'react';
import AudienceCard from './AudienceCard';
import studentsImg from '../../assets/images/students.png';
import dataAnalystImg from '../../assets/images/data-analysis.png';
import developersImg from '../../assets/images/developers.png';
import businessAnalystImg from '../../assets/images/business-analyst.jpg';
import enterpenure from "../../assets/images/enterpenure.jpg";
import trainers from "../../assets/images/new-teacher-trainers.jpg";

const audienceData = [
  { title: 'University Students', image: studentsImg },
  { title: 'Data Analysts', image: dataAnalystImg },
  { title: 'AI/ML Developers', image: developersImg },
  { title: 'Business Analysts', image: businessAnalystImg },
  { title: 'Entrepreneur', image: enterpenure },
  { title: 'Trainers', image: trainers },
];

const AudienceSection = () => {
  return (
    <section className="py-16 bg-lightBg">
      <div className="max-w-6xl mx-auto px-4">

        <h2 className="text-center text-2xl md:text-3xl font-bold text-primary mb-10">
          Prepixus is For You
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 place-items-center">
          {audienceData.map((aud, index) => (
            <AudienceCard key={index} title={aud.title} image={aud.image} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default AudienceSection;
