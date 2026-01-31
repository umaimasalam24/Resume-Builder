import person from '../assets/person.png'
import summary from '../assets/summary.png'
import badge from '../assets/badge.png'
import course from '../assets/course.png'
import education from '../assets/education.png'
import globe from '../assets/globe.png'
import laptop from '../assets/laptop.png'
import work from '../assets/work.png'

export default function Home() {

  return (
    <>
      {/* Hero Section */}
      <section className="text-black dark:text-blue-100 body-font bg-white dark:bg-black transition-colors duration-500">
        <div className="container px-5 py-20 mx-auto">

          {/* Heading */}
          <div className="text-center mb-16">
            <h1 className="sm:text-3xl text-2xl font-semibold text-blue-600 dark:text-blue-400">
              Resume Builder Sections
            </h1>
            <p className="text-gray-600 dark:text-blue-200 mt-4">
              Fill in the details below to create your complete professional resume.
            </p>
            <div className="h-1 w-24 bg-blue-600 dark:bg-blue-400 rounded mx-auto mt-4"></div>
          </div>

          {/* Cards Grid */}
          <div className="flex flex-wrap -m-4">

            {[
              { img: person, title: "Personal Information", desc: "Add your full name, email, phone number, address, and LinkedIn profile." },
              { img: summary, title: "Professional Summary", desc: "Write a short overview highlighting your career goals and strengths." },
              { img: work, title: "Work Experience", desc: "Add job title, company name, duration, and key responsibilities." },
              { img: education, title: "Education", desc: "Include degree, institution name, and graduation year." },
              { img: globe, title: "Languages", desc: "Mention languages you speak and your proficiency level." },
              { img: badge, title: "Area of Expertise", desc: "Highlight your core strengths and professional competencies." },
              { img: course, title: "Courses", desc: "Add certifications or professional training programs completed." },
              { img: laptop, title: "Computer Skills", desc: "List software tools, technologies, and technical proficiencies." },
            ].map((item, index) => (
              <div key={index} className="xl:w-1/4 md:w-1/2 p-4">
                <div className="bg-blue-50 dark:bg-[#111111] p-6 rounded-xl shadow-md hover:shadow-blue-300/40 dark:hover:shadow-blue-500/30 hover:scale-105 transition duration-300">

                  <div className="flex justify-center mb-3">
                    <img src={item.img} alt="" className="w-12 h-12" />
                  </div>

                  <h2 className="text-lg font-semibold text-blue-700 dark:text-blue-400 mb-3 text-center">
                    {item.title}
                  </h2>

                  <p className="text-gray-700 dark:text-blue-200 text-sm text-center">
                    {item.desc}
                  </p>

                </div>
              </div>
            ))}

          </div>
        </div>
      </section>
    </>
  );
}
