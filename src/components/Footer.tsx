// src/components/Footer.tsx

import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear(); // Gets the current year dynamically

  return (
    <footer className="bg-gray-800 text-gray-400 mt-12 py-6">
      <div className="container mx-auto text-center">
        <p>&copy; {currentYear} Anton Gerard Ramos. All Rights Reserved.</p>
        <div className="flex justify-center space-x-4 mt-2">
          <Link href="https://github.com/Tonchiiii" target="_blank" className="hover:text-white transition-colors">
            GitHub
          </Link>
          <span>•</span>
          <Link href="https://www.linkedin.com/in/anton-ramos/" target="_blank" className="hover:text-white transition-colors">
            LinkedIn
          </Link>
        </div>
      </div>
    </footer>
  );
}