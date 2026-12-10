const Experience = () => {
  const experiences = [
    {
      id: 1,
      company: "Freelance",
      role: "Independent Software Engineer",
      duration: "Aug 2025 – Present",
      description: [
        `Built AI-powered lead qualification and workflow integrations with Twilio, OpenAI, ElevenLabs, Make and n8n; estimated 40% increase in qualified leads and 60+ hours/month of manual work saved.`,
      ],
    },
    {
      id: 2,
      company: "Adaptive Insurance",
      role: "Software Engineer (Contract)",
      duration: "May – Aug 2025",
      description: [
        `Built NestJS, TypeScript and PostgreSQL APIs for weather-driven insurance workflows, including NIPR producer-compliance verification; estimated 30% improvement in data access speed.`,
      ],
    },
    {
      id: 3,
      company: "Dun & Bradstreet",
      role: "Software Engineering Intern",
      duration: "May – Aug 2024",
      description: [
        `Built customer-facing redesign components and Adobe Experience Manager redirects using React, TypeScript, Java and XML.`,
      ],
    },
    {
      id: 4,
      company: "Amazon",
      role: "Software Engineering Intern",
      duration: "May – Aug 2023",
      description: [
        `Built a customer-facing advertising privacy feature in Java and React; wrote Mockito unit tests to support compliance requirements.`,
      ],
    },
  ]

  return (
    <section id="experience" className="section-container bg-gray-50 dark:bg-gray-900">
      <h2 className="section-title">Work Experience</h2>
      
      <div className="max-w-4xl mx-auto">
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={exp.id}
              className="bg-white dark:bg-gray-950 rounded-lg shadow-md dark:shadow-black/30 p-6 md:p-8 hover:shadow-lg transition-shadow border border-transparent dark:border-gray-800"
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100">{exp.role}</h3>
                  <p className="text-xl text-blue-600 dark:text-blue-400 font-semibold mt-1">{exp.company}</p>
                </div>
                <div className="mt-2 md:mt-0 text-right">
                  <p className="text-gray-600 dark:text-gray-300 font-medium">{exp.duration}</p>
                </div>
              </div>
              
              <ul className="space-y-2 mt-4">
                {exp.description.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start text-gray-700 dark:text-gray-300">
                    <span className="text-blue-600 dark:text-blue-400 mr-3 mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
