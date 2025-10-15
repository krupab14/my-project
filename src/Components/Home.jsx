import React from "react";

// Reusable Feature Card Component
const FeatureCard = ({ title, description, color }) => (
  <div className="bg-gray-800 p-6 rounded-xl shadow-2xl transition duration-300 hover:scale-[1.02] hover:shadow-blue-500/30">
    <div
      className={`h-12 w-12 rounded-full mb-4 flex items-center justify-center ${color}`}
    >
      {/* Placeholder SVG Icon */}
      <svg
        className="h-6 w-6 text-white"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M12 8c1.657 0 3 .895 3 2s-1.343 2-3 2-3-.895-3-2 1.343-2 3-2z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    </div>
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p className="text-gray-400 text-sm">{description}</p>
  </div>
);

const Home = () => {
  const features = [
    {
      title: "Intuitive Design",
      description:
        "Our platforms are built with user experience in mind, ensuring a seamless journey from start to finish.",
      color: "bg-blue-500",
    },
    {
      title: "Real-time Data",
      description:
        "Access your critical information instantly with our high-speed, low-latency data infrastructure.",
      color: "bg-teal-500",
    },
    {
      title: "Global Support",
      description:
        "Our dedicated support team is available 24/7 to help you resolve any issues, anywhere in the world.",
      color: "bg-purple-500",
    },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-950 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="text-center py-16 mb-12 border-b border-gray-800">
          <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400 mb-4">
            Welcome to the Future
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Discover cutting-edge solutions designed to elevate your everyday
            experience. Simple, powerful, and elegant.
          </p>
          <button className="mt-8 px-8 py-3 bg-blue-600 text-white font-semibold rounded-full shadow-lg hover:bg-blue-700 transition duration-300 transform hover:scale-105">
            Get Started
          </button>
        </section>

        {/* Features Grid */}
        <section className="grid md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </section>
      </div>
    </div>
  );
};

export default Home;
