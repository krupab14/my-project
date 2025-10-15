import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-white text-lg font-bold mb-3">Company</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-blue-400">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400">
                Careers
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400">
                Press
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400">
                Blog
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-white text-lg font-bold mb-3">Resources</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-blue-400">
                Docs
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400">
                API
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400">
                Community
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400">
                Support
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-white text-lg font-bold mb-3">Legal</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-blue-400">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400">
                Terms of Service
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400">
                Cookie Policy
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-white text-lg font-bold mb-3">Follow Us</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-blue-400">
                Twitter
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400">
                LinkedIn
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400">
                GitHub
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400">
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="text-center text-gray-500 text-sm mt-8 border-t border-gray-800 pt-4">
        © {new Date().getFullYear()} YourCompany. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
