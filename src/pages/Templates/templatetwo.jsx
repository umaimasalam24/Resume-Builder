import React from "react";
import "./TemplateTwo.css";

export default function TemplateTwo({ data }) {
  if (!data) return <p className="text-center mt-10">Loading template...</p>;

  // Convert comma-separated skills string to array if needed
  const skills = Array.isArray(data.skills)
    ? data.skills
    : data.skills?.split?.(",").map((s) => s.trim()) || [];

  return (
    <div className="template-two flex flex-col md:flex-row bg-white min-h-screen text-gray-900">

      {/* Sidebar */}
      <aside className="t2-sidebar md:w-1/3 bg-gray-100 p-6 md:p-8">
        <h1 className="t2-name text-3xl font-bold mb-4">
          {data.firstName} {data.lastName}
        </h1>

        <div className="t2-block mb-6">
          <h3 className="font-semibold text-lg mb-2">Contact</h3>
          {data.email && <p>{data.email}</p>}
          {data.phone && <p>{data.phone}</p>}
          {data.website && <p>{data.website}</p>}
          {data.location && <p>{data.location}</p>}
        </div>

        {skills.length > 0 && (
          <div className="t2-block">
            <h3 className="font-semibold text-lg mb-2">Skills</h3>
            <ul className="list-disc ml-5 space-y-1">
              {skills.map((skill, i) => (
                <li key={i}>{skill}</li>
              ))}
            </ul>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className="t2-content md:w-2/3 p-6 md:p-8">

        {data.summary && (
          <div className="t2-section mb-6">
            <h2 className="text-2xl font-bold mb-2">Professional Summary</h2>
            <p>{data.summary}</p>
          </div>
        )}

        {data.experience && (
          <div className="t2-section mb-6">
            <h2 className="text-2xl font-bold mb-2">Work Experience</h2>
            {Array.isArray(data.experience)
              ? data.experience.map((job, i) => (
                  <div key={i} className="mb-3">
                    <h3 className="font-semibold text-lg">{job.title} @ {job.company}</h3>
                    <span className="text-sm text-gray-600">{job.duration}</span>
                    <ul className="list-disc ml-5 mt-1">
                      {job.details?.map((point, j) => (
                        <li key={j}>{point}</li>
                      ))}
                    </ul>
                  </div>
                ))
              : <p>{data.experience}</p>}
          </div>
        )}

        {data.education && (
          <div className="t2-section mb-6">
            <h2 className="text-2xl font-bold mb-2">Education</h2>
            {Array.isArray(data.education)
              ? data.education.map((edu, i) => (
                  <div key={i} className="mb-2">
                    <p className="font-semibold">{edu.degree}</p>
                    <p className="italic text-gray-600">{edu.institution}</p>
                    <span className="text-sm">{edu.year}</span>
                  </div>
                ))
              : <p>{data.education}</p>}
          </div>
        )}

      </main>
    </div>
  );
}
