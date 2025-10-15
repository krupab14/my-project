import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 justify-items-center">
          <div>
            <h3 className="text-white text-lg font-bold mb-2">Company</h3>
            <ul className="space-y-1 text-sm">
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
            <h3 className="text-white text-lg font-bold mb-2">Resources</h3>
            <ul className="space-y-1 text-sm">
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
            <h3 className="text-white text-lg font-bold mb-2">Legal</h3>
            <ul className="space-y-1 text-sm">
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
            <h3 className="text-white text-lg font-bold mb-2">Follow Us</h3>
            <ul className="space-y-1 text-sm">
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

        <div className="text-gray-500 text-sm mt-6 border-t border-gray-800 pt-4">
          © {new Date().getFullYear()} YourCompany. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
