import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 flex flex-col items-center justify-center px-6 py-12">
      <div className="max-w-3xl text-center">
        <h1 className="text-4xl font-bold text-blue-400 mb-4">About Us</h1>
        <p className="text-gray-300 leading-relaxed">
          We’re a passionate team of developers and designers dedicated to
          creating simple, efficient, and modern web solutions. Our goal is to
          turn ideas into impactful digital experiences that make a difference.
        </p>
        <p className="text-gray-400 mt-4">
          Founded in 2024, we continue to explore new technologies and design
          trends to deliver high-quality products for clients and users around
          the world.
        </p>
      </div>
    </div>
  );
};

export default About;
