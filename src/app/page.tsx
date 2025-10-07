// src/app/page.tsx

import ProjectCard, { Repo } from "@/components/ProjectCard";
import ContactForm from "@/components/ContactForm";


// This function fetches your data from the GitHub API.
// The `revalidate` option tells Next.js to cache the result for one day (86400 seconds).
async function getRepositories(): Promise<Repo[]> {
  const GITHUB_USERNAME = "Tonchiiii"; // <-- IMPORTANT: REPLACE THIS
  
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos`, {
      next: { revalidate: 86400 } 
    });

    if (!res.ok) {
      // If the response is not OK, throw an error
      throw new Error('Failed to fetch repositories');
    }

    const data = await res.json();
    // Sort repositories by the number of stars in descending order
    return data.sort((a: Repo, b: Repo) => b.stargazers_count - a.stargazers_count);
    
  } catch (error) {
    console.error("Error fetching repositories:", error);
    return []; // Return an empty array in case of an error
  }
}

export default async function HomePage() {
  const repos = await getRepositories();

  return (
    <>
      {/* Hero Section */}
      <section className="container mx-auto flex flex-col items-center px-4 py-24 text-center">
        <h1 className="text-4xl font-bold leading-tight md:text-6xl">
          Hi, I am <span className="text-cyan-400">Anton Gerard Ramos</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-gray-300 md:text-xl">
          A passionate Software Engineer based in Las Piñas, Philippines, crafting robust digital solutions and building for the modern web.
        </p>
        <a 
          href="#projects" 
          className="mt-8 inline-block bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors"
        >
          View My Work
        </a>
      </section>

      {/* Projects Section */}
      <section id="projects" className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">
          Projects
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {repos.length > 0 ? (
            repos.map((repo) => (
              <ProjectCard key={repo.id} repo={repo} />
            ))
          ) : (
            <p className="text-center col-span-full">Could not fetch projects from GitHub.</p>
          )}
        </div>
      </section>
      
      <section id="contact" className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">
          Get In Touch
        </h2>
        <ContactForm />
      </section>
    </>
  );
}