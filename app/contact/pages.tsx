
import Link from "next/link";

export default function Contact() {
  return (
    <main className="min-h-screen bg-[#0b0714] text-white">
      <nav className="flex justify-between px-6 md:px-16 py-6 border-b border-white/10">
        <Link href="/" className="text-2xl font-bold">
          Eya<span className="text-purple-500">.</span>
        </Link>

        <div className="flex gap-6 text-gray-300">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/projects">Projects</Link>
        </div>
      </nav>

      <section className="max-w-3xl mx-auto px-6 py-28 text-center">
        <p className="text-purple-400 uppercase tracking-widest mb-4">
          Get in touch
        </p>

        <h1 className="text-5xl font-bold mb-6">
          Contact <span className="text-purple-500">Me</span>
        </h1>

        <p className="text-gray-400 leading-8 mb-12">
          I'm open to internship opportunities, collaborations
          and exciting projects. Feel free to contact me!
        </p>

        <div className="bg-[#191326] border border-white/10 rounded-2xl p-8 space-y-8">

          <div>
            <p className="text-gray-400 mb-2">Email</p>
            <a
              href="mailto:eyafray123@gmail.com"
              className="text-purple-400 hover:text-purple-300"
            >
              eyafray123@gmail.com
            </a>
          </div>

          <div>
            <p className="text-gray-400 mb-2">GitHub</p>
            <a
              href="https://github.com/eyafray123-coder"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-400 hover:text-purple-300"
            >
              github.com/eyafray123-coder
            </a>
          </div>

        </div>
      </section>
    </main>
  );
}
