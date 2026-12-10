import { profile } from '../data/profile'

const Footer = () => (
  <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-600 dark:text-gray-400">
      <p>&copy; {new Date().getFullYear()} {profile.name}</p>
      <div className="flex gap-6">
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 dark:hover:text-blue-400">LinkedIn</a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 dark:hover:text-blue-400">GitHub</a>
        <a href={`mailto:${profile.email}`} className="hover:text-blue-600 dark:hover:text-blue-400">Email</a>
      </div>
    </div>
  </footer>
)

export default Footer
