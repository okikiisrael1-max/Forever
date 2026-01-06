import React, { useState } from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="px-[10%] py-16">
      <h1 className="text-4xl font-extrabold text-center mb-2">
        Contact <span className="text-red-600">Us</span>
      </h1>
      <div className="flex mx-auto my-1 h-2 w-32 bg-red-600 rounded-full" />

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Contact Info */}
        <div className="flex flex-col gap-6">
          <h2 className="text-2xl font-bold">Get in Touch</h2>
          <p className="text-gray-500">
            We’d love to hear from you! Whether you have a question about our products, orders, or anything else, our team is ready to answer all your questions.
          </p>

          <div className="flex flex-col gap-3 text-gray-600">
            <p><strong>Address:</strong> 123 Fashion St, New York, NY 10001</p>
            <p><strong>Email:</strong> support@forever.com</p>
            <p><strong>Phone:</strong> +1 234 567 890</p>
          </div>

          <div className="flex gap-4 text-gray-600 text-2xl mt-4">
            <a href="#" className="hover:text-red-600 transition-colors"><FaFacebookF /></a>
            <a href="#" className="hover:text-red-600 transition-colors"><FaInstagram /></a>
            <a href="#" className="hover:text-red-600 transition-colors"><FaTwitter /></a>
            <a href="#" className="hover:text-red-600 transition-colors"><FaYoutube /></a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-gray-100 p-8 rounded-lg shadow-md">
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="px-4 py-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-400"
              required
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              className="px-4 py-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-400"
              required
            />
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Subject"
              className="px-4 py-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-400"
              required
            />
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              rows="5"
              className="px-4 py-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-400"
              required
            />

            <button
              type="submit"
              className="mt-2 w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition-all"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
