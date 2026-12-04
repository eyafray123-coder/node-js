
import Link from "next/link";

const projects = [
  {
    title: "Student Management System",
    description:
      "A web application for managing students, teachers, subjects and grades.",
    technologies: "React, TypeScript, SOAP, MySQL",
  },
  {
    title: "Airbus – Consumption",
    description:
      "A dashboard for monitoring printer usage and displaying monthly and yearly printing statistics.",
    technologies: "JavaScript, Chart.js, Web Development",
  },
  {
    title: "React Applications",
    description:
      "Interactive applications developed using React components, hooks and state management.",
    technologies: "React, JavaScript, CSS",
  },
];

export default function Projects() {
  return (
    <main className="min-h-screen bg-[#0b0714] text-white">
      <nav className="flex justify-between px-6 md:px-16 py-6 border-b border-white/10">
        <Link href="/" className="text-2xl font-bold">
          Eya<span className="text-purple-500">.</span>
        </Link>

        <div className="flex gap-6 text-gray-300">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </nav>

      <section className="max-w-6xl mx-auto px-6 py-24">
        <p className="text-purple-400 uppercase tracking-widest mb-4">
          My work
        </p>

        <h1 className="text-5xl font-bold mb-12">
          My <span className="text-purple-500">Projects</span>
        </h1>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="bg-[#191326] border border-white/10 rounded-2xl p-8 hover:border-purple-500 transition"
            >
              <span className="text-purple-500 text-3xl font-bold">
                0{index + 1}
              </span>

              <h2 className="text-2xl font-bold mt-6 mb-4">
                {project.title}
              </h2>

              <p className="text-gray-400 leading-7">
                {project.description}
              </p>

              <p className="text-purple-300 text-sm mt-6">
                {project.technologies}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
