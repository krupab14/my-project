import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSent, setIsSent] = useState(false);

  const handleChange = (e) => {
    // Update the form data state based on input name
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Set status to sent, disable the button, and clear the form after a delay
    setIsSent(true);

    // In a real application, you would send formData to a backend API here (e.g., using fetch).
    console.log("Form Submitted:", formData);

    setTimeout(() => {
      setIsSent(false);
      setFormData({ name: "", email: "", message: "" });
    }, 3000);
  };

  const InputField = ({ name, label, type = "text", required = true }) => (
    <div className="mb-4">
      <label
        htmlFor={name}
        className="block text-sm font-medium text-gray-300 mb-1"
      >
        {label}
      </label>
      <input
        type={type}
        id={name}
        name={name}
        required={required}
        value={formData[name]}
        onChange={handleChange}
        className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400
                   focus:ring-blue-500 focus:border-blue-500 transition duration-200 shadow-inner"
      />
    </div>
  );

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-950 flex items-center justify-center py-12">
      <div className="w-full max-w-lg mx-auto px-4">
        <div className="bg-gray-800 p-8 md:p-10 rounded-2xl shadow-2xl border border-gray-700">
          <h1 className="text-3xl font-bold text-white text-center mb-6">
            Get in Touch
          </h1>
          <p className="text-center text-gray-400 mb-8">
            We'd love to hear from you. Send us a message and we'll respond
            within 24 hours.
          </p>

          <form onSubmit={handleSubmit}>
            <InputField name="name" label="Full Name" />
            <InputField name="email" label="Email Address" type="email" />

            <div className="mb-6">
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-300 mb-1"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows="4"
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400
                           focus:ring-blue-500 focus:border-blue-500 transition duration-200 resize-none shadow-inner"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={isSent}
              className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-700 
                         transition duration-300 transform hover:scale-[1.01] disabled:bg-green-600 disabled:cursor-not-allowed"
            >
              {isSent ? "Message Sent!" : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
