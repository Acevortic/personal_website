const Skills = () => {
  const skillCategories = [
    { category: "Languages", skills: ["Python", "TypeScript", "JavaScript", "Java", "SQL", "Bash"] },
    { category: "Backend & APIs", skills: ["Node.js", "NestJS", "FastAPI", "Fastify", "React", "REST", "WebSockets", "Webhooks"] },
    { category: "Data", skills: ["PostgreSQL", "SQLite", "Redis"] },
    { category: "Infra & Testing", skills: ["Linux", "Docker", "GitHub Actions", "Git", "pytest", "Vitest", "Mockito"] },
    { category: "AI", skills: ["LLM APIs", "Tool use & agent workflows", "MCP", "Twilio", "ElevenLabs"] },
  ]

  return (
    <section id="skills" className="section-container bg-white dark:bg-gray-950">
      <h2 className="section-title">Skills & Technologies</h2>
      
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6 shadow-sm hover:shadow-md dark:shadow-black/30 transition-shadow border border-transparent dark:border-gray-800"
            >
              <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4">{category.category}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-4 py-2 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-lg text-gray-700 dark:text-gray-200 font-medium hover:border-blue-500 hover:text-blue-600 dark:hover:border-blue-400 dark:hover:text-blue-300 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
