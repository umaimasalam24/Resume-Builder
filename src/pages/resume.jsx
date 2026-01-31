import { useState } from "react";
import { db } from "./Templates/firebase"; // make sure your firebase is initialized
import { doc, setDoc } from "firebase/firestore";

import Tempone from "./Templates/templateone";
import Temptwo from "./Templates/templatetwo";
import TempThree from "./Templates/templatethree";
import "./Resume.css";

export default function Resume() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    profession: "",
    educationDegree: "",
    educationInstitution: "",
    educationYear: "",
    experienceTitle: "",
    experienceCompany: "",
    experienceDuration: "",
    experienceDetails: "",
    skills: "",
    summary: "",
    website: "",
  });

  const [showTemplates, setShowTemplates] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [loading, setLoading] = useState(false);

  // Input handler
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Save to Firebase
  const saveToFirebase = async () => {
    try {
      setLoading(true);
      // Use email as document ID or generate a unique ID
      const docRef = doc(db, "resumes", formData.email || "temp_resume");
      await setDoc(docRef, formData);
      setLoading(false);
      setShowTemplates(true); // move to template selection
    } catch (error) {
      console.error("Error saving to Firebase:", error);
      setLoading(false);
    }
  };

  return (
    <div className="resume-container p-6 md:p-12 min-h-screen bg-gray-100">
      <h1 className="text-3xl md:text-4xl font-bold mb-8 text-center">Resume Builder</h1>

      {/* -------- Form Section -------- */}
      {!showTemplates && !selectedTemplate && (
        <div className="resume-grid">

          {/* Personal Info */}
          <div className="card">
            <h2 className="card-title">Personal Information</h2>
            <label>First Name</label>
            <input name="firstName" value={formData.firstName} onChange={handleChange} placeholder="Enter first name" />
            <label>Last Name</label>
            <input name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Enter last name" />
            <label>Phone</label>
            <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Enter phone number" />
            <label>Email</label>
            <input name="email" value={formData.email} onChange={handleChange} placeholder="Enter email" />
            <label>Profession / Title</label>
            <input name="profession" value={formData.profession} onChange={handleChange} placeholder="Enter your profession" />
            <label>Website / LinkedIn</label>
            <input name="website" value={formData.website} onChange={handleChange} placeholder="Enter website or LinkedIn" />
          </div>

          {/* Education */}
          <div className="card">
            <h2 className="card-title">Education</h2>
            <label>Degree</label>
            <input name="educationDegree" value={formData.educationDegree} onChange={handleChange} placeholder="Enter degree" />
            <label>Institution</label>
            <input name="educationInstitution" value={formData.educationInstitution} onChange={handleChange} placeholder="Enter institution" />
            <label>Year</label>
            <input name="educationYear" value={formData.educationYear} onChange={handleChange} placeholder="Graduation year" />
          </div>

          {/* Work Experience */}
          <div className="card">
            <h2 className="card-title">Work Experience</h2>
            <label>Job Title</label>
            <input name="experienceTitle" value={formData.experienceTitle} onChange={handleChange} placeholder="Enter job title" />
            <label>Company</label>
            <input name="experienceCompany" value={formData.experienceCompany} onChange={handleChange} placeholder="Enter company name" />
            <label>Duration</label>
            <input name="experienceDuration" value={formData.experienceDuration} onChange={handleChange} placeholder="Duration" />
            <label>Details</label>
            <textarea name="experienceDetails" value={formData.experienceDetails} onChange={handleChange} placeholder="Describe responsibilities" />
          </div>

          {/* Skills */}
          <div className="card">
            <h2 className="card-title">Skills</h2>
            <input name="skills" value={formData.skills} onChange={handleChange} placeholder="Enter skills separated by commas" />
          </div>

          {/* Summary */}
          <div className="card full-width">
            <h2 className="card-title">Professional Summary</h2>
            <textarea name="summary" value={formData.summary} onChange={handleChange} placeholder="Write your professional summary..." />
          </div>

          {/* Save & Choose Template */}
          <div className="button-wrapper full-width text-center">
            <button className="template-btn" onClick={saveToFirebase} disabled={loading}>
              {loading ? "Saving..." : "Save & Choose Template →"}
            </button>
          </div>
        </div>
      )}

      {/* -------- Template Selection -------- */}
      {showTemplates && !selectedTemplate && (
        <div className="template-selection text-center">
          <h2 className="text-2xl font-bold mb-6">Select a Template</h2>
          <div className="template-cards flex flex-wrap justify-center gap-6">
            <div className="template-card" onClick={() => setSelectedTemplate("one")}>
              Template 1
            </div>
            <div className="template-card" onClick={() => setSelectedTemplate("two")}>
              Template 2
            </div>
            <div className="template-card" onClick={() => setSelectedTemplate("three")}>
              Template 3
            </div>
          </div>
          <button className="mt-6 text-blue-600 hover:underline" onClick={() => setShowTemplates(false)}>
            ← Back to Form
          </button>
        </div>
      )}

      {/* -------- Render Selected Template -------- */}
      {selectedTemplate === "one" && <Tempone data={formData} />}
      {selectedTemplate === "two" && <Temptwo data={formData} />}
      {selectedTemplate === "three" && <TempThree data={formData} />}

      {/* Back button when viewing template */}
      {selectedTemplate && (
        <div className="text-center mt-4">
          <button className="text-blue-600 hover:underline" onClick={() => setSelectedTemplate(null)}>
            ← Back to Form
          </button>
        </div>
      )}
    </div>
  );
}
