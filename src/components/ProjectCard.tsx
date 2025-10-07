// src/components/ProjectCard.tsx

import Link from 'next/link';
import { FiStar, FiGithub } from 'react-icons/fi'; // We'll need to install this icon library

// This defines the shape of the data we expect for each project
export interface Repo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
}

interface ProjectCardProps {
  repo: Repo;
}

export default function ProjectCard({ repo }: ProjectCardProps) {
  return (
    <div className="bg-gray-800 rounded-lg p-6 flex flex-col justify-between h-full shadow-lg hover:shadow-cyan-500/20 transition-shadow">
      <div>
        <div className="flex justify-between items-start mb-4">
          <Link href={repo.html_url} target="_blank">
            <h3 className="text-xl font-bold text-white hover:text-cyan-400 transition-colors">
              {repo.name}
            </h3>
          </Link>
          <div className="flex items-center text-gray-400">
            <FiStar className="mr-1" />
            <span>{repo.stargazers_count}</span>
          </div>
        </div>
        <p className="text-gray-400 text-sm mb-4">
          {repo.description || 'No description provided.'}
        </p>
      </div>
      <Link href={repo.html_url} target="_blank" className="text-cyan-400 hover:underline mt-auto flex items-center">
        View on GitHub <FiGithub className="ml-2" />
      </Link>
    </div>
  );
}