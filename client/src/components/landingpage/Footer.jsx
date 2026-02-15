import React from 'react';

const Footer = () => {
  const quickLinks = [
    { name: 'About Us', href: '/about' },
    { name: 'Features', href: '#' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Contact Us', href: '/contactUs' },
  ];

  const infoLinks = [
    { name: 'Disclaimer', href: '#' },
    { name: 'Troubleshooting', href: '#' },
    { name: 'Privacy Policy', href: '#' },
    { name: 'Data Protection', href: '#' },
    { name: 'Terms of Service', href: '#' },
  ];

  

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">

      <div className="relative max-w-7xl mx-auto px-6 md:px-16 pt-16 pb-8">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-primary mb-4">NoCodeNexus</h3>
            <p className="text-gray-400 text-sm mb-6">
              Empowering everyone to build AI models without code.
            </p>

            
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="text-white font-bold mb-4">Information</h4>
            <ul className="space-y-2">
              {infoLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4">Get In Touch</h4>

            <a
              href="mailto:nocodenexus@gmail.com"
              className="inline-block px-5 py-3 bg-primary text-white rounded-lg hover:opacity-90 transition"
            >
              Contact Us
            </a>

            <p className="text-gray-400 text-sm mt-4">Lahore, Pakistan</p>
            <p className="text-gray-400 text-sm">24/7 Support</p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 text-center text-sm text-gray-400">
          © 2025 <span className="text-white font-semibold">NoCodeNexus</span>. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
