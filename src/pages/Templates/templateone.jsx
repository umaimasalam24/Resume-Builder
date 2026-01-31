import React, { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "./firebase"; // Make sure your firebase config is imported correctly

// Helper component for Skill Dots
const SkillItem = ({ label, dots }) => (
  <div className="mb-2">
    <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">{label}</p>
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className={`h-2.5 w-2.5 rounded-full ${
            i < dots ? "bg-black dark:bg-blue-300" : "bg-gray-300"
          }`}
        />
      ))}
    </div>
  </div>
);

export default function TemplateOne({ templateId }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const docRef = doc(db, "resumes", templateId);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setData(docSnap.data());
        } else {
          console.log("No such resume found!");
        }
      } catch (error) {
        console.error("Error fetching resume:", error);
      }
    }
    fetchData();
  }, [templateId]);

  if (!data) return <p className="text-center mt-10">Loading resume...</p>;

  return (
    <div className="bg-gray-100 dark:bg-gray-900 min-h-screen p-6 md:p-12 font-sans">
      <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 shadow-2xl p-8 md:p-12 border-t-8 border-blue-600">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between mb-8">
          <div>
            <h1 className="text-5xl font-extrabold text-blue-600 dark:text-blue-300 leading-tight">
              {data.firstName || "First Name"}
            </h1>
            <h1 className="text-5xl font-extrabold text-gray-900 dark:text-white leading-tight">
              {data.lastName || "Last Name"}
            </h1>
            <p className="text-gray-400 dark:text-gray-300 font-semibold tracking-widest mt-2 uppercase">
              {data.profession || "Profession / Title"}
            </p>
          </div>
          <div className="text-right mt-4 md:mt-0 text-gray-600 dark:text-gray-300 space-y-1 text-sm">
            {data.email && <p>{data.email}</p>}
            {data.website && <p>{data.website}</p>}
            {data.phone && <p>{data.phone}</p>}
            {data.location && <p>{data.location}</p>}
          </div>
        </header>

        <hr className="border-t-2 border-gray-100 dark:border-gray-700 mb-8" />

        {/* Summary */}
        {data.summary && data.summary.length > 0 && (
          <section className="mb-10">
            <h2 className="text-blue-600 dark:text-blue-300 font-bold text-xl mb-4">
              {data.profession || "Summary"}
            </h2>
            <ul className="list-disc ml-5 text-gray-700 dark:text-gray-300 space-y-2">
              {data.summary.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        <hr className="border-t-2 border-black dark:border-gray-700 mb-8" />

        {/* Experience */}
        {data.experience && data.experience.length > 0 && (
          <section className="mb-10">
            <h2 className="text-blue-600 dark:text-blue-300 font-bold text-xl mb-6">
              Professional Experience
            </h2>
            {data.experience.map((job, idx) => (
              <div key={idx} className="mb-8">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-xl font-bold dark:text-white">{job.title}</h3>
                  <span className="font-bold text-sm dark:text-gray-300">{job.duration}</span>
                </div>
                <p className="font-bold italic text-gray-800 dark:text-gray-300 mb-2">{job.company}</p>
                <ul className="list-disc ml-5 text-gray-700 dark:text-gray-300 space-y-1">
                  {job.details.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        )}

        <hr className="border-t-2 border-black dark:border-gray-700 mb-8" />

        {/* Education */}
        {data.education && data.education.length > 0 && (
          <section className="mb-10">
            <h2 className="text-blue-600 dark:text-blue-300 font-bold text-xl mb-4">Education</h2>
            <div className="space-y-4">
              {data.education.map((edu, i) => (
                <div key={i} className="flex justify-between">
                  <div>
                    <p className="font-bold text-lg dark:text-white">{edu.degree}</p>
                    <p className="text-gray-600 dark:text-gray-300 italic">{edu.institution}</p>
                  </div>
                  <span className="font-bold text-sm dark:text-gray-300">{edu.year}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        <hr className="border-t-2 border-black dark:border-gray-700 mb-8" />

        {/* Skills & Interests */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {data.skills && data.skills.length > 0 && (
            <section>
              <h2 className="text-blue-600 dark:text-blue-300 font-bold text-xl mb-4">Skills</h2>
              <div className="grid grid-cols-2 gap-4">
                {data.skills.map((skill, i) => (
                  <SkillItem key={i} label={skill.name} dots={skill.level} />
                ))}
              </div>
            </section>
          )}

          {data.interests && (
            <section>
              <h2 className="text-blue-600 dark:text-blue-300 font-bold text-xl mb-4">Interests</h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm">
                {data.interests}
              </p>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
