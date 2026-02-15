import React, { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Header from "./Header";

const FAQ = () => {
  const [openItems, setOpenItems] = useState([]);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-cubic',
    });
  }, []);

  const faqs = [
    {
      question: "What is NoCodeNexus?",
      answer: "NoCodeNexus is an AI-powered platform that enables anyone to build, train, and deploy machine learning models without writing a single line of code. Our intuitive interface guides you through data preprocessing, model selection, training, and evaluation—making AI accessible to everyone."
    },
    {
      question: "Do I need programming knowledge?",
      answer: "Absolutely not! NoCodeNexus is specifically designed for non-coders. Whether you're a business analyst, student, researcher, or entrepreneur, our guided workflows and visual interface make it easy to build powerful ML models without any programming expertise."
    },
    {
      question: "What types of models can I build?",
      answer: "NoCodeNexus supports a wide range of machine learning models including classification, regression, clustering, and more. You can build predictive models, recommendation systems, anomaly detection, customer segmentation, and various other AI solutions tailored to your needs."
    },
    {
      question: "How does data preprocessing work?",
      answer: "Our smart preprocessing pipeline automatically handles missing values, encodes categorical features, scales numerical data, and applies dimensionality reduction techniques like PCA. The system intelligently detects data issues and applies best practices to prepare your dataset for optimal model performance."
    },
    {
      question: "Can I export my trained models?",
      answer: "Yes! Once your model is trained and validated, you can download it in standard formats or deploy it directly via our API. This allows you to integrate your AI models into your applications, dashboards, or business workflows seamlessly."
    },
    {
      question: "What file formats are supported?",
      answer: "NoCodeNexus supports common data formats including CSV, Excel (XLSX, XLS), JSON, and more. Simply drag and drop your file, and our system will automatically detect the structure and prepare it for analysis."
    },
    {
      question: "Is my data secure and private?",
      answer: "Absolutely. We take data security seriously. All data is encrypted in transit and at rest. We follow industry-standard security practices and comply with data protection regulations. Your data is yours—we never share or use it for any purpose other than your analysis."
    },
    {
      question: "What's the pricing model?",
      answer: "We offer a free trial so you can explore the platform. Our paid plans are designed to scale with your needs—from individual users to enterprise teams. Visit our pricing page for detailed information on features and limits for each tier."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <div>
        <Header/>
    <section className="relative py-20 px-4 bg-gradient-to-b from-white via-orange-50/20 to-white overflow-hidden">
      
      {/* Animated Background Elements */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse-slow" style={{animationDelay: '1s'}}></div>

      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #f97316 1px, transparent 0)',
          backgroundSize: '48px 48px',
          height: '100%'
        }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-full mb-6">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
            <span className="text-sm font-semibold text-primary tracking-wide">FREQUENTLY ASKED QUESTIONS</span>
          </div>

          {/* Main Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6">
            <span className="text-gray-900">Got Questions?</span>
            <br />
            <span className="bg-gradient-to-r from-primary via-accent to-accentLight bg-clip-text text-transparent">
              We've Got Answers
            </span>
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions about NoCodeNexus. For additional support,{' '}
            <a href="/contactUs" className="text-primary hover:text-primaryHover font-semibold transition-colors">
              contact our team
            </a>
            .
          </p>

          {/* Decorative Line */}
          <div className="flex items-center justify-center gap-2 mt-8">
            <div className="h-0.5 w-16 bg-gradient-to-r from-transparent via-primary to-primary rounded-full"></div>
            <div className="w-2 h-2 rounded-full bg-primary"></div>
            <div className="h-0.5 w-16 bg-gradient-to-l from-transparent via-primary to-primary rounded-full"></div>
          </div>
        </div>

        {/* FAQ Grid - 2 Columns */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {faqs.map((faq, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 50}
              className="group"
            >
              <div
                className={`h-full bg-white border-2 rounded-2xl overflow-hidden transition-all duration-300 ${
                  openItems.includes(index)
                    ? 'border-primary shadow-lg shadow-primary/10'
                    : 'border-gray-100 hover:border-primary/30 hover:shadow-md'
                }`}
              >
                {/* Question Button */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left px-6 py-5 flex items-start justify-between gap-4 transition-colors duration-300"
                >
                  {/* Question Number & Text */}
                  <div className="flex-1">
                    <div className="flex items-start gap-3">
                      <span className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                        openItems.includes(index)
                          ? 'bg-gradient-to-br from-primary to-accent text-white'
                          : 'bg-orange-50 text-primary group-hover:bg-orange-100'
                      }`}>
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h3 className={`font-bold text-base md:text-lg leading-tight transition-colors duration-300 ${
                        openItems.includes(index) ? 'text-primary' : 'text-gray-900 group-hover:text-primary'
                      }`}>
                        {faq.question}
                      </h3>
                    </div>
                  </div>

                  {/* Toggle Icon */}
                  <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${
                    openItems.includes(index)
                      ? 'bg-primary text-white rotate-180'
                      : 'bg-gray-50 text-gray-400 group-hover:bg-orange-50 group-hover:text-primary'
                  }`}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>

                {/* Answer Panel */}
                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    openItems.includes(index) ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-6 pb-6">
                    <div className="pt-3 pb-2 pl-11 border-t border-gray-100">
                      <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom Accent Line */}
                <div className={`h-1 bg-gradient-to-r from-primary via-accent to-accentLight transform transition-all duration-500 origin-left ${
                  openItems.includes(index) ? 'scale-x-100' : 'scale-x-0'
                }`}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Section - Split Layout */}
        <div className="grid md:grid-cols-2 gap-8" data-aos="fade-up">
          
          {/* CTA Card */}
          <div className="bg-gradient-to-br from-primary to-accent rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                Still Have Questions?
              </h3>
              <p className="text-white/90 mb-6 leading-relaxed">
                Our support team is ready to help you get started with NoCodeNexus.
              </p>
              <a 
                href="/contactUs"
                className="group inline-flex items-center gap-2 px-6 py-3 bg-white text-primary rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                <span>Contact Support</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-6 bg-white rounded-2xl border-2 border-gray-100 hover:border-primary/30 hover:shadow-lg transition-all duration-300">
              <div className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-1">
                10k+
              </div>
              <div className="text-gray-600 text-xs font-medium">Active Users</div>
            </div>
            <div className="text-center p-6 bg-white rounded-2xl border-2 border-gray-100 hover:border-primary/30 hover:shadow-lg transition-all duration-300">
              <div className="text-3xl font-bold bg-gradient-to-r from-accent to-accentLight bg-clip-text text-transparent mb-1">
                50k+
              </div>
              <div className="text-gray-600 text-xs font-medium">Models Built</div>
            </div>
            <div className="text-center p-6 bg-white rounded-2xl border-2 border-gray-100 hover:border-primary/30 hover:shadow-lg transition-all duration-300">
              <div className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-1">
                98%
              </div>
              <div className="text-gray-600 text-xs font-medium">Satisfaction</div>
            </div>
          </div>
        </div>

      </div>

      <style jsx>{`
        .animate-pulse-slow {
          animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </section>
    </div>
  );
};

export default FAQ;