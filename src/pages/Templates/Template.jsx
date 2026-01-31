import { useState } from "react";
import { useNavigate } from "react-router-dom";
import image1 from '../Templates/temp1.jpg';
import image2 from '../Templates/T.png';
import image3 from '../Templates/Temp3.jpg';
export default function Template() {
  const navigate = useNavigate();

  return (
    <section className="text-gray-600 body-font">
      <div className="container px-5 py-24 mx-auto">
        <h1 className="text-3xl font-bold text-center mb-12">Choose Your Resume Template</h1>
        <div className="flex flex-wrap -m-4">

          {/* Template One */}
          <div className="p-4 md:w-1/3 cursor-pointer">
            <div 
              className="h-full border-2 border-gray-200 border-opacity-60 rounded-lg overflow-hidden hover:shadow-lg transition"
              onClick={() => navigate("/templateone")}
            >
              <img className="lg:h-80 md:h-60 w-full object-cover object-center" src={image1} alt="Template 1"/>
              <div className="p-6">
                <h2 className="tracking-widest text-xs title-font font-medium text-gray-400 mb-1">CATEGORY</h2>
                <h1 className="title-font text-lg font-medium text-gray-900 mb-3">Template One</h1>
                <p className="leading-relaxed mb-3">A clean and professional resume template.</p>
                <div className="flex items-center flex-wrap ">
                  <span className="text-blue-500 inline-flex items-center font-medium hover:text-blue-700">
                    Make it Yours
                    <svg className="w-4 h-4 ml-2" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14"></path>
                      <path d="M12 5l7 7-7 7"></path>
                    </svg>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Template Two */}
          <div className="p-4 md:w-1/3 cursor-pointer">
            <div 
              className="h-full border-2 border-gray-200 border-opacity-60 rounded-lg overflow-hidden hover:shadow-lg transition"
              onClick={() => navigate("/templatetwo")}
            >
              <img className="lg:h-80 md:h-60 w-full object-cover object-center" src={image2} alt="Template 2"/>
              <div className="p-6">
                <h2 className="tracking-widest text-xs title-font font-medium text-gray-400 mb-1">CATEGORY</h2>
                <h1 className="title-font text-lg font-medium text-gray-900 mb-3">Template Two</h1>
                <p className="leading-relaxed mb-3">A modern template with bold headers.</p>
                <div className="flex items-center flex-wrap ">
                  <span className="text-blue-500 inline-flex items-center font-medium hover:text-blue-700">
                    Make it Yours
                    <svg className="w-4 h-4 ml-2" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14"></path>
                      <path d="M12 5l7 7-7 7"></path>
                    </svg>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Template Three */}
          <div className="p-4 md:w-1/3 cursor-pointer">
            <div 
              className="h-full border-2 border-gray-200 border-opacity-60 rounded-lg overflow-hidden hover:shadow-lg transition"
              onClick={() => navigate("/templatethree")}
            >
              <img className="lg:h-80 md:h-60 w-full object-cover object-center" src={image3} alt="Template 3"/>
              <div className="p-6">
                <h2 className="tracking-widest text-xs title-font font-medium text-gray-400 mb-1">CATEGORY</h2>
                <h1 className="title-font text-lg font-medium text-gray-900 mb-3">Template Three</h1>
                <p className="leading-relaxed mb-3">Creative layout for a standout resume.</p>
                <div className="flex items-center flex-wrap ">
                  <span className="text-blue-500 inline-flex items-center font-medium hover:text-blue-700">
                    Make it Yours
                    <svg className="w-4 h-4 ml-2" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14"></path>
                      <path d="M12 5l7 7-7 7"></path>
                    </svg>
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
