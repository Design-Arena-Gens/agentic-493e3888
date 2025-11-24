"use client";

import { Code2, Github, Linkedin, Mail, ExternalLink, Briefcase, GraduationCap, Award } from "lucide-react";

export default function Home() {
  const skills = {
    frameworks: ["React", "Angular", "Next.js", "Vue.js"],
    languages: ["TypeScript", "JavaScript", "HTML5", "CSS3"],
    tools: ["Git", "Webpack", "Vite", "Jest", "Cypress"],
    styling: ["Tailwind CSS", "SCSS", "Styled Components", "Material UI"]
  };

  const projects = [
    {
      title: "E-Commerce Dashboard",
      tech: "React, TypeScript, Redux",
      description: "Built a comprehensive admin dashboard with real-time analytics, inventory management, and order tracking.",
      link: "#"
    },
    {
      title: "Enterprise CRM System",
      tech: "Angular, RxJS, NgRx",
      description: "Developed a customer relationship management system handling 10k+ users with role-based access control.",
      link: "#"
    },
    {
      title: "Social Media Platform",
      tech: "Next.js, React Query, Tailwind",
      description: "Created a responsive social platform with real-time messaging, post interactions, and user profiles.",
      link: "#"
    },
    {
      title: "Component Library",
      tech: "React, Storybook, TypeScript",
      description: "Designed and implemented a reusable component library with 50+ components used across multiple projects.",
      link: "#"
    }
  ];

  const experience = [
    {
      title: "Senior Frontend Developer",
      company: "Tech Solutions Inc.",
      period: "2023 - Present",
      description: "Leading frontend architecture decisions, mentoring junior developers, and implementing complex features using React and Angular."
    },
    {
      title: "Frontend Developer",
      company: "Digital Innovations Ltd.",
      period: "2022 - 2023",
      description: "Developed responsive web applications, optimized performance, and collaborated with UX designers to create seamless user experiences."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md z-50 border-b border-slate-700">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Code2 className="w-6 h-6 text-blue-400" />
            <span className="font-bold text-xl">Portfolio</span>
          </div>
          <div className="flex gap-6">
            <a href="#about" className="hover:text-blue-400 transition">About</a>
            <a href="#skills" className="hover:text-blue-400 transition">Skills</a>
            <a href="#projects" className="hover:text-blue-400 transition">Projects</a>
            <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col items-center text-center">
            <div className="mb-8">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-4xl font-bold">
                FD
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Frontend Developer
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-4">
              Crafting Beautiful, Performant Web Experiences
            </p>
            <p className="text-lg text-gray-400 mb-8 max-w-2xl">
              3 years of experience building modern web applications with React & Angular
            </p>
            <div className="flex gap-4">
              <a href="#contact" className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition">
                Get In Touch
              </a>
              <a href="#projects" className="px-8 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg font-semibold transition">
                View Work
              </a>
            </div>
            <div className="flex gap-6 mt-8">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition">
                <Github className="w-6 h-6" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="mailto:developer@example.com" className="hover:text-blue-400 transition">
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-slate-800/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-gradient">About Me</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                I'm a passionate frontend developer with 3 years of professional experience building scalable,
                user-centric web applications. I specialize in React and Angular, with a strong focus on
                creating performant and accessible interfaces.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                I believe in writing clean, maintainable code and staying up-to-date with the latest
                web technologies and best practices. I'm always eager to tackle new challenges and
                collaborate with teams to deliver exceptional digital experiences.
              </p>
            </div>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Briefcase className="w-6 h-6 text-blue-400 mt-1" />
                <div>
                  <h3 className="font-semibold text-xl mb-2">Professional Experience</h3>
                  <p className="text-gray-400">3+ years in frontend development, working on enterprise applications and user-facing products</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Award className="w-6 h-6 text-purple-400 mt-1" />
                <div>
                  <h3 className="font-semibold text-xl mb-2">Key Achievements</h3>
                  <p className="text-gray-400">Improved application performance by 40%, led migration to TypeScript, mentored 5+ junior developers</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <GraduationCap className="w-6 h-6 text-green-400 mt-1" />
                <div>
                  <h3 className="font-semibold text-xl mb-2">Continuous Learning</h3>
                  <p className="text-gray-400">Certified in React and Angular, regular contributor to open-source projects</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-gradient">Technical Skills</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 hover:border-blue-500 transition">
              <h3 className="text-xl font-semibold mb-4 text-blue-400">Frameworks</h3>
              <ul className="space-y-2">
                {skills.frameworks.map((skill) => (
                  <li key={skill} className="text-gray-300">{skill}</li>
                ))}
              </ul>
            </div>
            <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 hover:border-purple-500 transition">
              <h3 className="text-xl font-semibold mb-4 text-purple-400">Languages</h3>
              <ul className="space-y-2">
                {skills.languages.map((skill) => (
                  <li key={skill} className="text-gray-300">{skill}</li>
                ))}
              </ul>
            </div>
            <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 hover:border-green-500 transition">
              <h3 className="text-xl font-semibold mb-4 text-green-400">Tools</h3>
              <ul className="space-y-2">
                {skills.tools.map((skill) => (
                  <li key={skill} className="text-gray-300">{skill}</li>
                ))}
              </ul>
            </div>
            <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 hover:border-pink-500 transition">
              <h3 className="text-xl font-semibold mb-4 text-pink-400">Styling</h3>
              <ul className="space-y-2">
                {skills.styling.map((skill) => (
                  <li key={skill} className="text-gray-300">{skill}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20 px-6 bg-slate-800/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-gradient">Work Experience</h2>
          <div className="space-y-8">
            {experience.map((job, index) => (
              <div key={index} className="bg-slate-900/50 p-8 rounded-lg border border-slate-700">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-semibold text-blue-400">{job.title}</h3>
                    <p className="text-xl text-gray-300">{job.company}</p>
                  </div>
                  <span className="text-gray-400 font-semibold">{job.period}</span>
                </div>
                <p className="text-gray-300 text-lg">{job.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-gradient">Featured Projects</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 hover:border-blue-500 transition group">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-semibold">{project.title}</h3>
                  <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-blue-400 transition" />
                </div>
                <p className="text-blue-400 text-sm mb-3">{project.tech}</p>
                <p className="text-gray-300 leading-relaxed">{project.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-slate-800/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-gradient">Let's Work Together</h2>
          <p className="text-xl text-gray-300 mb-8">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:developer@example.com" className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition flex items-center gap-2 justify-center">
              <Mail className="w-5 h-5" />
              Email Me
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="px-8 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg font-semibold transition flex items-center gap-2 justify-center">
              <Linkedin className="w-5 h-5" />
              LinkedIn
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="px-8 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg font-semibold transition flex items-center gap-2 justify-center">
              <Github className="w-5 h-5" />
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-slate-700">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>&copy; 2024 Frontend Developer Portfolio. Built with Next.js, React & Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
}
