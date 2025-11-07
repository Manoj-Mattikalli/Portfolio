import React, { useState } from "react";

const Form = ({ setFormData }) => {
  const [data, setData] = useState({
    name: "",
    title: "",
    about: "",
    skills: "",
    phone: "",
    email: "",
    hobbies: "",
    address: "",
    github: "",
    linkedin: "",
    image: "",
    education: "",
    experience: "",
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormData(data);
  };

  return (
    <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-lg">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
        Create Your Portfolio
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Basic Info */}
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={data.name}
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-2 focus:ring focus:ring-blue-300"
          required
        />

        <input
          type="text"
          name="title"
          placeholder="Your Title (e.g. Web Developer)"
          value={data.title}
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-2 focus:ring focus:ring-blue-300"
          required
        />

        <textarea
          name="about"
          placeholder="About You"
          value={data.about}
          onChange={handleChange}
          rows="3"
          className="w-full border rounded-lg px-4 py-2 focus:ring focus:ring-blue-300"
        ></textarea>

        {/* Contact Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={data.phone}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2 focus:ring focus:ring-blue-300"
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={data.email}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2 focus:ring focus:ring-blue-300"
          />
        </div>

        <input
          type="text"
          name="address"
          placeholder="Address (City, Country)"
          value={data.address}
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-2 focus:ring focus:ring-blue-300"
        />

        <input
          type="text"
          name="hobbies"
          placeholder="Hobbies (comma separated)"
          value={data.hobbies}
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-2 focus:ring focus:ring-blue-300"
        />

        {/* Skills */}
        <input
          type="text"
          name="skills"
          placeholder="Skills (comma separated)"
          value={data.skills}
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-2 focus:ring focus:ring-blue-300"
        />

        {/* Education */}
        <textarea
          name="education"
          placeholder="Education Details (e.g. B.Tech in CSE - XYZ University)"
          value={data.education}
          onChange={handleChange}
          rows="2"
          className="w-full border rounded-lg px-4 py-2 focus:ring focus:ring-blue-300"
        ></textarea>

        {/* Experience */}
        <textarea
          name="experience"
          placeholder="Experience Details (e.g. Frontend Developer at ABC Company)"
          value={data.experience}
          onChange={handleChange}
          rows="2"
          className="w-full border rounded-lg px-4 py-2 focus:ring focus:ring-blue-300"
        ></textarea>

        {/* Links */}
        <input
          type="text"
          name="github"
          placeholder="GitHub URL"
          value={data.github}
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-2 focus:ring focus:ring-blue-300"
        />
        <input
          type="text"
          name="linkedin"
          placeholder="LinkedIn URL"
          value={data.linkedin}
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-2 focus:ring focus:ring-blue-300"
        />
        <input
          type="text"
          name="image"
          placeholder="Profile Image URL"
          value={data.image}
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-2 focus:ring focus:ring-blue-300"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Create Portfolio
        </button>
      </form>
    </div>
  );
};

export default Form;
