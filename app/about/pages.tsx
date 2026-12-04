
import Link from "next/link";

export default function About() {
  return (
    <main className="min-h-screen bg-[#0b0714] text-white">

      <nav className="flex justify-between items-center px-6 md:px-16 py-6 border-b border-white/10">
        <Link href="/" className="text-2xl font-bold">
          Eya<span className="text-purple-500">.</span>
        </Link>

        <div className="flex gap-6 text-gray-300">
          <Link href="/">Home</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </nav>

      <section className="max-w-4xl mx-auto px-6 py-24">
        <p className="text-purple-400 uppercase tracking-widest mb-4">
          Discover my journey
        </p>

        <h1 className="text-5xl font-bold mb-10">
          About <span className="text-purple-500">Me</span>
        </h1>

        <div className="bg-[#191326] border border-white/10 rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-5">
            Who am I?
          </h2>

          <p className="text-gray-400 leading-8">
            My name is Eya, and I am a second-year Computer Science
            student specializing in Software Engineering and Computer
            Systems (GLSI).

            I am passionate about technology, web development and
            creating applications that solve real-world problems.
            I enjoy learning new technologies and improving my
            programming skills through practical projects.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-5">
            My Education
          </h2>

          <p className="text-purple-400 font-semibold">
            Computer Science – GLSI
          </p>
          <p className="text-gray-400 mt-2">
            Second-year student
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-5">
            Professional Experience
          </h2>

          <p className="text-purple-400 font-semibold">
            Airbus – Internship
          </p>

          <p className="text-gray-400 mt-2 leading-8">
            During my internship at Airbus, I worked on a printer
            consumption monitoring project. The application focuses
            on tracking printing activity and displaying monthly
            and yearly statistics.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-5">
            My Goal
          </h2>

          <p className="text-gray-400 leading-8">
            My goal is to become a skilled Full Stack Developer,
            gain professional experience and contribute to
            innovative software projects.
          </p>

        </div>

        <Link href="/projects" className="inline-block mt-8 text-purple-400">
          Explore My Projects →
        </Link>
      </section>
    </main>
  );
}
