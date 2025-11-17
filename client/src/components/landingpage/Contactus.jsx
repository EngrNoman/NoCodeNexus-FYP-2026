import React, { useState } from "react";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contactus"
      className="min-h-screen bg-lightBg mb-6 flex justify-center items-center px-4"
    >
      <div className="backdrop-blur-xl bg-white/80 border border-borderLight shadow-lg rounded-2xl max-w-2xl w-full p-10 md:p-12">
        <h2 className="text-4xl font-extrabold text-primary text-center mb-2">
          Get in Touch
        </h2>
        <p className="text-center text-primary mb-8 text-sm md:text-base">
          We'd love to hear from you! Fill in your details and we’ll get back to you soon.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Name"
              className="w-full px-4 py-3 rounded-xl border border-borderLight shadow-sm focus:outline-none focus:ring-2 focus:ring-primary transition"
            />
          </div>
          <div>
          
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="email@gmail.com"
              className="w-full px-4 py-3 rounded-xl border border-borderLight shadow-sm focus:outline-none focus:ring-2 focus:ring-primary transition"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-black mb-1">Message</label>
            <textarea
              name="message"
              required
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your message here..."
              rows={5}
              className="w-full px-4 py-3 rounded-xl border border-borderLight shadow-sm focus:outline-none focus:ring-2 focus:ring-primary transition"
            ></textarea>
          </div>

          <div className="text-center">
            <button
              type="submit"
              className="bg-primary hover:bg-primaryHover text-white font-semibold px-8 py-3 rounded-xl shadow-md transition duration-300"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactUs;
