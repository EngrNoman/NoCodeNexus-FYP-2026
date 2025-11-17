import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-lightBg text-black pt-10 pb-6 px-6 md:px-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 text-sm mb-10">
        <div>
          <h4 className="text-black/70 font-semibold mb-4">QUICK LINKS</h4>
          <ul className="space-y-2">
            <li><a href="#" className="font-semibold hover:text-primary transition">About Us</a></li>
            <li><a href="#" className="font-semibold hover:text-primary transition">Why Prepixus?</a></li>
            <li><a href="#" className="font-semibold hover:text-primary transition">Contact Us</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-black/70 font-semibold mb-4">INFORMATION</h4>
          <ul className="space-y-2">
            <li><a href="#" className="font-semibold hover:text-primary transition">Disclaimer</a></li>
            <li><a href="#" className="font-semibold hover:text-primary transition">Troubleshooting</a></li>
            <li><a href="#" className="font-semibold hover:text-primary transition">Privacy Policy</a></li>
            <li><a href="#" className="font-semibold hover:text-primary transition">Data Protection</a></li>
            <li><a href="#" className="font-semibold hover:text-primary transition">Sources of Information</a></li>
          </ul>
        </div>

        <div className="flex flex-col items-center justify-center text-center md:col-span-2 lg:col-span-1">
          <p className="text-sm text-black/70 mb-4 font-semibold uppercase tracking-wide">
            FOR ANY ASSISTANCE, PLEASE EMAIL US AT
          </p>
          <button className="bg-primary px-6 py-2 rounded-md border border-borderLight text-white font-semibold hover:bg-primaryHover transition">
            nocodenexus@gmail.com
          </button>
        </div>
      </div>

      <div className="border-t border-borderLight mt-6 pt-4 flex justify-between items-center text-sm text-black/60">
        <p className="text-left text-xs md:text-sm font-semibold">@NOCODENEXUS 2025.</p>
        <p className="text-right text-xs md:text-sm font-semibold">ALL RIGHTS RESERVED.</p>
      </div>
    </footer>
  );
};

export default Footer;
