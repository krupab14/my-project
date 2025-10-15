import React from "react";

const Navbar = () => {
  const navItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="bg-gray-900 shadow-xl border-b border-blue-600/50">
      <div className="flex justify-between items-center h-16 max-w-7xl mx-auto px-4">
        {/* Logo */}
        <div className="flex-shrink-0">
          <a
            href="/"
            className="text-2xl font-extrabold text-blue-400 tracking-wider transition-colors duration-200 hover:text-blue-300"
          >
            My Logo
          </a>
        </div>

        {/* Nav Links */}
        <div className="flex items-baseline space-x-4">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="px-3 py-2 rounded-lg text-sm font-medium text-gray-300 transition-colors duration-200 hover:bg-blue-700 hover:text-white"
            >
              {item.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
