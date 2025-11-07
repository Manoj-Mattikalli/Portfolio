import React from "react";

const Portfolio = ({ data, goBack }) => {
  const skillsArray = data.skills ? data.skills.split(",").map(s => s.trim()) : [];
  const hobbiesArray = data.hobbies ? data.hobbies.split(",").map(h => h.trim()) : [];

  return (
    <div className="bg-white shadow-2xl rounded-2xl w-full max-w-4xl p-10">
      {/* Header */}
      <div className="flex flex-col items-center text-center">
        <img
          src={data.image || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
          alt="Profile"
          className="w-32 h-32 rounded-full object-cover border-4 border-blue-500"
        />
        <h1 className="text-3xl font-bold mt-4 text-gray-800">{data.name}</h1>
        <p className="text-blue-600 font-medium">{data.title}</p>
      </div>

      {/* Contact */}
      <div className="mt-8 border-t pt-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-2">Contact</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-gray-600">
          {data.phone && <p>📞 {data.phone}</p>}
          {data.email && <p>📧 {data.email}</p>}
          {data.address && <p>📍 {data.address}</p>}
        </div>
      </div>

      {/* About */}
      <div className="mt-8 border-t pt-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-2">About Me</h2>
        <p className="text-gray-600 leading-relaxed">{data.about}</p>
      </div>

      {/* Education */}
      {data.education && (
        <div className="mt-8 border-t pt-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Education</h2>
          <p className="text-gray-600 leading-relaxed whitespace-pre-line">{data.education}</p>
        </div>
      )}

      {/* Experience */}
      {data.experience && (
        <div className="mt-8 border-t pt-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Experience</h2>
          <p className="text-gray-600 leading-relaxed whitespace-pre-line">{data.experience}</p>
        </div>
      )}

      {/* Skills */}
      <div className="mt-8 border-t pt-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-2">Skills</h2>
        <div className="flex flex-wrap gap-2">
          {skillsArray.map((skill, idx) => (
            <span
              key={idx}
              className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Hobbies */}
      {hobbiesArray.length > 0 && (
        <div className="mt-8 border-t pt-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Hobbies</h2>
          <div className="flex flex-wrap gap-2">
            {hobbiesArray.map((hobby, idx) => (
              <span
                key={idx}
                className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium"
              >
                {hobby}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Links */}
      <div className="mt-10 flex justify-center gap-6">
        {data.github && (
          <a
            href={data.github}
            target="_blank"
            rel="noreferrer"
            className="text-gray-600 hover:text-black font-medium"
          >
            GitHub
          </a>
        )}
        {data.linkedin && (
          <a
            href={data.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-gray-600 hover:text-blue-600 font-medium"
          >
            LinkedIn
          </a>
        )}
      </div>

      {/* Go Back */}
      <div className="mt-10 flex justify-center">
        <button
          onClick={goBack}
          className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg transition"
        >
          Go Back
        </button>
      </div>
    </div>
  );
};

export default Portfolio;
