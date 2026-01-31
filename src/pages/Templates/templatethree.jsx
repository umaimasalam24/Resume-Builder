import React from "react";
import "./TemplateThree.css";

export default function TemplateThree({ data }) {
  if (!data) return <p className="text-center mt-10">Loading template...</p>;

  // Convert comma-separated skills or languages to arrays if needed
  const skills = Array.isArray(data.skills)
    ? data.skills
    : data.skills?.split?.(",").map((s) => s.trim()) || [];
  const languages = Array.isArray(data.languages)
    ? data.languages
    : data.languages?.split?.(",").map((l) => l.trim()) || [];

  return (
    <div className="template-three bg-white dark:bg-gray-800 min-h-screen text-gray-900 dark:text-gray-100 p-6 md:p-10">

      {/* Header */}
      <header className="t3-header mb-8">
        <h1 className="t3-name text-4xl md:text-5xl font-bold mb-2">
          {data.firstName} {data.lastName}
        </h1>
        <p className="t3-contact text-sm md:text-base text-gray-600 dark:text-gray-300">
          {data.email} {data.phone && `| ${data.phone}`} {data.website && `| ${data.website}`}
        </p>
      </header>

      {/* Professional Summary */}
      {data.summary && data.summary.length > 0 && (
        <section className="t3-section mb-6">
          <h2 className="text-2xl font-bold mb-2">Professional Summary</h2>
          {Array.isArray(data.summary)
            ? data.summary.map((s, i) => <p key={i}>{s}</p>)
            : <p>{data.summary}</p>}
        </section>
      )}

      {/* Work Experience */}
      {data.experience?.length > 0 && (
        <section className="t3-section mb-6">
          <h2 className="text-2xl font-bold mb-2">Work Experience</h2>
          {data.experience.map((job, i) => (
            <div key={i} className="mb-3">
              <p className="font-semibold">{job.title} @ {job.company}</p>
              <span className="text-sm text-gray-600 dark:text-gray-400">{job.duration}</span>
              <ul className="list-disc ml-5 mt-1">
                {job.details?.map((point, j) => <li key={j}>{point}</li>)}
              </ul>
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {data.education?.length > 0 && (
        <section className="t3-section mb-6">
          <h2 className="text-2xl font-bold mb-2">Education</h2>
          {data.education.map((edu, i) => (
            <div key={i} className="mb-2">
              <p className="font-semibold">{edu.degree}</p>
              <p className="italic text-gray-600 dark:text-gray-400">{edu.institution}</p>
              <span className="text-sm">{edu.year}</span>
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="t3-section mb-6">
          <h2 className="text-2xl font-bold mb-2">Skills</h2>
          <ul className="list-disc ml-5">
            {skills.map((skill, i) => <li key={i}>{skill}</li>)}
          </ul>
        </section>
      )}

      {/* Languages */}
      {languages.length > 0 && (
        <section className="t3-section mb-6">
          <h2 className="text-2xl font-bold mb-2">Languages</h2>
          <ul className="list-disc ml-5">
            {languages.map((lang, i) => <li key={i}>{lang}</li>)}
          </ul>
        </section>
      )}

    </div>
  );
}
