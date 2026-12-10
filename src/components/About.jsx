const About = () => {
  return (
    <section id="about" className="section-container bg-white dark:bg-gray-950">
      <h2 className="section-title">About Me</h2>
      
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              Software engineer who builds and ships LLM-integrated products end to end: backend APIs,
              real-time voice and messaging integrations, event-driven workflows, and the infrastructure
              to run them. Experience in audit-heavy workflows (insurance compliance, shipment records).
              B.S. Computer Science, minor in Applied Mathematics.
            </p>

            <div className="pt-4">
              <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-4">Key Highlights</h3>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                <li className="flex items-start">
                  <span className="text-blue-600 dark:text-blue-400 mr-2">✓</span>
                  <span>LLM products built end to end</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 dark:text-blue-400 mr-2">✓</span>
                  <span>Real-time voice and messaging integrations</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 dark:text-blue-400 mr-2">✓</span>
                  <span>Audit-heavy domains: insurance compliance and shipment records</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 dark:text-blue-400 mr-2">✓</span>
                  <span>B.S. Computer Science, minor in Applied Mathematics</span>
                </li>
              </ul>
            </div>

            <div className="pt-4">
              <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-4">Education</h3>
              <ul className="space-y-3 text-gray-700 dark:text-gray-300">
                <li>
                  <p className="font-medium">Texas State University</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">B.S. Computer Science, Minor in Applied Mathematics, Dec 2024</p>
                </li>
                <li>
                  <p className="font-medium">Austin Community College</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">A.S. Computer and Information Science, Dec 2022</p>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="flex justify-center">
            <div className="w-64 h-64 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center shadow-xl">
              <span className="text-6xl text-white font-bold">MD</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
