import React from 'react';

const Footer = () => {
  const quickLinks = [
    { name: 'About Us', href: '#aboutus' },
    { name: 'Why Prepixus?', href: '#features' },
    { name: 'Contact Us', href: '#contactus' },
  ];

  const infoLinks = [
    { name: 'Disclaimer', href: '#' },
    { name: 'Troubleshooting', href: '#' },
    { name: 'Privacy Policy', href: '#' },
    { name: 'Data Protection', href: '#' },
    { name: 'Terms of Service', href: '#' },
  ];

  const socialLinks = [
    {
      name: 'Twitter',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675..." />
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569..." />
        </svg>
      ),
    },
    {
      name: 'GitHub',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path fillRule="evenodd" d="M12 2C6.477 2..." clipRule="evenodd" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 to-gray-800 text-white overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6 md:px-16 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          {/* Social Links */}
          <div className="flex gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href="#"
                className="group w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-gradient-to-br hover:from-primary hover:to-accent hover:border-transparent transition-all duration-300"
                aria-label={social.name}
              >
                <span className="text-gray-400 group-hover:text-white transition-colors">
                  {social.icon}
                </span>
              </a>
            ))}
          </div>

          {/* Quick Links */}
          <div>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group text-gray-400 hover:text-white transition-colors duration-300 flex items-center gap-2"
                  >
                    <svg className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 transition-all duration-300" />
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div>
            <ul className="space-y-3">
              {infoLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group text-gray-400 hover:text-white transition-colors duration-300 flex items-center gap-2"
                  >
                    <svg className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 transition-all duration-300" />
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <a
              href="mailto:nocodenexus@gmail.com"
              className="group inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-primary to-accent text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              Contact Us
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
