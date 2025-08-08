import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-darkblue text-white pt-10 pb-6 px-6 md:px-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 text-sm mb-10">
        <div>
          <h4 className="text-gray-300 font-semibold mb-4">QUICK LINKS</h4>
          <ul className="space-y-2">
            <li><a href="#" className="font-semibold ">About Us</a></li>
            <li><a href="#" className="font-semibold ">Why Prepixus?</a></li>
            <li><a href="#" className="font-semibold ">Contact Us</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-gray-300 font-semibold mb-4">INFORMATION</h4>
          <ul className="space-y-2">
            <li><a href="#" className="font-semibold ">Disclaimer</a></li>
            <li><a href="#" className="font-semibold ">Troubleshooting</a></li>
            <li><a href="#" className="font-semibold ">Privacy Policy</a></li>
            <li><a href="#" className="font-semibold ">Data Protection</a></li>
            <li><a href="#" className="font-semibold ">Sources of Information</a></li>
          </ul>
        </div>

        <div className="flex flex-col items-center justify-center text-center md:col-span-2 lg:col-span-1">
          <p className="text-sm text-gray-300 mb-4 font-semibold uppercase tracking-wide">
            FOR ANY ASSISTANCE, PLEASE EMAIL US AT
          </p>
          <button className="bg-darkblue px-6 py-2 rounded-md border border-white text-white ">
            nocodenexus@gmail.com
          </button>
        </div>
      </div>

      <div className="border-t border-gray-300 mt-6 pt-4 flex justify-between items-center text-sm text-gray-400">
        <p className="text-left text-xs md:text-sm font-semibold">@NOCODENEXUS 2025.</p>
        <p className="text-right text-xs md:text-sm font-semibold">ALL RIGHTS RESERVED.</p>
      </div>
    </footer>
  );
};

export default Footer;
