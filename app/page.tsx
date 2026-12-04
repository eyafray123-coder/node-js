
import Link from "next/link";

const skills = [
  "HTML", "CSS", "JavaScript", "TypeScript",
  "React", "Next.js", "Node.js", "Git",
  "MySQL", "Tailwind CSS"
];

const projects = [
  {
    title: "Student Management System",
    category: "Full Stack Development",
    description:
      "A web application for managing students, teachers, subjects and grades.",
    technologies: "React • TypeScript • SOAP • MySQL",
    number: "01",
  },
  {
    title: "Airbus – Consumption",
    category: "Internship Project",
    description:
      "A dashboard for monitoring printer consumption, including monthly and yearly statistics for black-and-white and color printing.",
    technologies: "Web Development • JavaScript • Chart.js",
    number: "02",
  },
  {
    title: "React Applications",
    category: "Frontend Development",
    description:
      "Interactive web applications built while learning React, components, hooks and state management.",
    technologies: "React • JavaScript • CSS",
    number: "03",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0b0714] text-white">

      {/* Navigation */}
      <nav className="flex justify-between items-center px-6 md:px-16 py-6 border-b border-white/10">
        <Link href="/" className="text-2xl font-bold">
          Eya<span className="text-purple-500">.</span>
        </Link>

        <div className="hidden md:flex gap-8 text-gray-300">
          <Link href="/" className="hover:text-purple-400">Home</Link>
          <Link href="/about" className="hover:text-purple-400">About</Link>
          <Link href="/projects" className="hover:text-purple-400">Projects</Link>
          <Link href="/contact" className="hover:text-purple-400">Contact</Link>
        </div>

        <Link
          href="/contact"
          className="border border-purple-500 px-5 py-2 rounded-lg hover:bg-purple-600 transition"
        >
          Let's Talk
        </Link>
      </nav>

      {/* Hero */}
      <section className="px-6 md:px-16 py-28 md:py-36 flex flex-col items-center text-center">

        <div className="mb-6 px-5 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-sm">
          Computer Science Student | Aspiring Developer
        </div>

        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          Hi, I'm <span className="text-purple-500">Eya</span>
          <br />
          I build digital experiences.
        </h1>

        <p className="mt-8 max-w-2xl text-gray-400 text-lg leading-8">
          I'm a second-year Computer Science student specializing
          in Software Engineering and Computer Systems (GLSI).
          Passionate about web development, technology and building
          creative solutions.
        </p>

        <div className="flex flex-wrap justify-center gap-5 mt-10">
          <Link
            href="/projects"
            className="bg-purple-600 hover:bg-purple-700 px-8 py-4 rounded-xl font-semibold transition"
          >
            Explore My Projects →
          </Link>

          <Link
            href="/contact"
            className="border border-white/20 hover:border-purple-500 px-8 py-4 rounded-xl transition"
          >
            Contact Me
          </Link>
        </div>

        <a
          href="https://github.com/eyafray123-coder"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 text-gray-400 hover:text-purple-400 transition"
        >
          GitHub: eyafray123-coder ↗
        </a>
      </section>

      {/* About Preview */}
      <section className="px-6 md:px-16 py-20 bg-[#100b1c]">
        <div className="max-w-5xl mx-auto">
          <p className="text-purple-400 uppercase tracking-widest text-sm mb-4">
            Get to know me
          </p>

          <h2 className="text-4xl font-bold mb-6">
            About <span className="text-purple-500">Me</span>
          </h2>

          <p className="text-gray-400 leading-8 max-w-3xl">
            I'm currently pursuing my studies in Génie Logiciel et
            Systèmes Informatiques (GLSI). Through my academic
            projects and internship experience at Airbus, I've been
            developing my technical skills and discovering how
            technology can solve real-world problems.
          </p>

          <Link
            href="/about"
            className="inline-block mt-8 text-purple-400 hover:text-purple-300"
          >
            More About Me →
          </Link>
        </div>
      </section>

      {/* Skills */}
      <section className="px-6 md:px-16 py-20">
        <div className="max-w-5xl mx-auto">
          <p className="text-purple-400 uppercase tracking-widest text-sm mb-4">
            What I work with
          </p>

          <h2 className="text-4xl font-bold mb-10">
            Technical <span className="text-purple-500">Skills</span>
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {skills.map((skill) => (
              <div
                key={skill}
                className="p-5 text-center rounded-xl bg-[#151020] border border-white/10 hover:border-purple-500 hover:-translate-y-1 transition"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="px-6 md:px-16 py-20 bg-[#100b1c]">
        <div className="max-w-5xl mx-auto">
          <p className="text-purple-400 uppercase tracking-widest text-sm mb-4">
            My recent work
          </p>

          <h2 className="text-4xl font-bold mb-12">
            Featured <span className="text-purple-500">Projects</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div
                key={project.number}
                className="bg-[#191326] border border-white/10 rounded-2xl p-7 hover:border-purple-500 transition"
              >
                <span className="text-purple-500 text-3xl font-bold">
                  {project.number}
                </span>

                <p className="text-purple-300 text-sm mt-6 mb-3">
                  {project.category}
                </p>

                <h3 className="text-xl font-bold mb-4">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm leading-7">
                  {project.description}
                </p>

                <p className="text-gray-500 text-xs mt-6">
                  {project.technologies}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/projects"
              className="text-purple-400 hover:text-purple-300"
            >
              View All Projects →
            </Link>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="px-6 py-24 text-center">
        <p className="text-purple-400 uppercase tracking-widest text-sm mb-4">
          Have a project in mind?
        </p>

        <h2 className="text-4xl md:text-5xl font-bold">
          Let's work <span className="text-purple-500">together.</span>
        </h2>

        <p className="text-gray-400 mt-6">
          Feel free to reach out for opportunities or collaboration.
        </p>

        <a
          href="mailto:eyafray123@gmail.com"
          className="inline-block mt-8 bg-purple-600 hover:bg-purple-700 px-8 py-4 rounded-xl transition"
        >
          Get In Touch →
        </a>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-8 text-center text-gray-500">
        <p>© 2026 Eya. Built with Next.js and Tailwind CSS.</p>

        <a
          href="https://github.com/eyafray123-coder"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-3 hover:text-purple-400"
        >
          GitHub ↗
        </a>
      </footer>

    </main>
  );
}
