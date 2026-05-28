import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col items-center justify-center text-center space-y-6">
          {/* App Download Links */}
          <div className="flex flex-col md:flex-row gap-6 items-center">
            {/* Play Store Link */}
            <a
              href="https://play.google.com/store/apps/dev?id=7677395612732001942"
              className="px-6 py-2 bg-white text-gray-900 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors"
            >
              Download User App
            </a>

            {/* App Store Link */}
            <a
              href="#" // Replace with your actual App Store link
              className="px-6 py-2 bg-gray-700 text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-gray-600 transition-colors"
            >
              Download on iOS
            </a>

            {/* Driver App Link */}
            <a
              href="https://book.algtransportandlogistics.com/driver-ws/v2/apk"
              className="text-xs font-semibold uppercase tracking-widest border border-gray-700 px-6 py-2 rounded-full hover:border-white hover:text-white transition-all"
            >
              Download Driver App & Earn
            </a>
          </div>

          {/* Updated indicator text */}
          <span className="text-[10px] mt-1 text-gray-500 italic">
            Available on Android and iOS
          </span>

          {/* Divider line for structure */}
          <div className="w-16 h-px bg-gray-800"></div>

          {/* Branding & Copyright */}
          <div className="flex flex-col items-center gap-2">
            <p className="text-lg font-bold text-white tracking-widest">ALG</p>
            <p className="text-sm tracking-wide">
              &copy; {currentYear} All rights reserved.
            </p>
          </div>

          {/* Legal Links Section */}
          <div className="flex gap-6">
            <a
              href="/privacy-policy"
              className="text-xs font-semibold uppercase tracking-widest hover:text-white transition-colors duration-300 py-2 border-b border-transparent hover:border-white"
            >
              Privacy Policy
            </a>

            <a
              href="https://algtransportandlogistics.com/docs/tnc.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold uppercase tracking-widest hover:text-white transition-colors duration-300 py-2 border-b border-transparent hover:border-white"
            >
              Terms And Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
