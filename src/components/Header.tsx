// src/components/Header.tsx

import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-gray-900 text-white shadow-md">
      <nav className="container mx-auto flex items-center justify-between p-4">
        {/* Logo / Home Link */}
        <div>
          <Link href="/" className="text-xl font-bold hover:text-cyan-400 transition-colors">
            Anton Gerard Ramos
          </Link>
        </div>

        {/* Navigation Links */}
        <ul className="flex items-center space-x-6">
          <li>
            <Link href="#projects" className="hover:text-cyan-400 transition-colors">
              Projects
            </Link>
          </li>
          <li>
            <Link href="#contact" className="hover:text-cyan-400 transition-colors">
              Contact
            </Link>
          </li>
          <li>
            <a 
              href="/resume.pdf" // We will add your resume PDF later
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-4 rounded-md transition-colors"
            >
              Resume
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}