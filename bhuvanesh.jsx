import React, { useState, useEffect } from 'react';

// --- SVG Icons (for single-file convenience) ---

const BriefcaseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 mr-3 text-white/70">
    <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
);

const GraduationCapIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 mr-3 text-white/70">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" />
  </svg>
);

const CodeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 mr-2">
        <polyline points="16 18 22 12 16 6"></polyline>
        <polyline points="8 6 2 12 8 18"></polyline>
    </svg>
);

const CertificateIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 mr-2">
        <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path>
        <path d="M14 2v4a2 2 0 0 0 2 2h4"></path>
        <path d="m10 13-2 2 2 2"></path>
        <path d="m14 13 2 2-2 2"></path>
    </svg>
);


const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
    <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6.1a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.9c0 4.7 2.7 5.8 5.5 6.1-.6.5-.9 1.2-.9 2.2V22" />
  </svg>
);

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);


// --- Reusable Glass Card Component ---
const GlassCard = ({ children, className }) => (
  <div className={`bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl shadow-lg p-6 md:p-8 transition-all duration-300 hover:border-white/20 hover:shadow-2xl ${className}`}>
    {children}
  </div>
);

// --- Header Component ---
const Header = () => (
  <header className="fixed top-0 left-0 w-full z-50 p-4">
    <nav className="max-w-7xl mx-auto flex justify-between items-center bg-black/20 backdrop-blur-md border border-white/10 rounded-full px-6 py-3 shadow-lg">
      <a href="#" className="text-xl font-bold text-white tracking-wider">DB</a>
      <div className="hidden md:flex space-x-8 items-center text-white/80">
        {['About', 'Experience', 'Projects', 'Skills', 'Contact'].map(item => (
          <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-white transition-colors duration-300 relative group">
            {item}
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
          </a>
        ))}
      </div>
      <a href="#contact" className="hidden md:inline-block bg-white/10 border border-white/20 text-white px-4 py-2 rounded-full hover:bg-white/20 transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.2)]">
        Let's Talk
      </a>
    </nav>
  </header>
);

// --- Main App Component ---
export default function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event) => {
      setMousePos({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="min-h-screen bg-black text-white font-sans antialiased relative overflow-hidden">
      {/* Background glowing blob */}
      <div 
        className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full filter blur-3xl opacity-30 animate-pulse"
        style={{ transform: `translate(${mousePos.x / 50}px, ${mousePos.y / 50}px)` }}
      ></div>
       <div 
        className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full filter blur-3xl opacity-30 animate-pulse animation-delay-4000"
        style={{ transform: `translate(-${mousePos.x / 40}px, -${mousePos.y / 40}px)` }}
      ></div>

      <Header />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 relative z-10">
        
        {/* --- Hero Section --- */}
        <section id="hero" className="text-center min-h-[60vh] flex flex-col justify-center items-center">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-br from-white to-gray-400">
            Doddi Bhuvanesh
          </h1>
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-8">
            Aspiring Software Developer | Passion for Python, Front-End, and UI/UX
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#" className="px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-white/20">
              View Resume
            </a>
            <a href="#contact" className="px-8 py-3 bg-white/10 border border-white/20 text-white font-semibold rounded-full hover:bg-white/20 transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]">
              Contact Me
            </a>
          </div>
        </section>

        {/* Section Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent my-16 md:my-24"></div>
        
        {/* --- About Me Section --- */}
        <section id="about" className="scroll-mt-24">
            <h2 className="text-3xl font-bold text-center mb-12 tracking-wide">About Me</h2>
            <div className="grid md:grid-cols-3 gap-8 items-center">
                <div className="md:col-span-2">
                    <GlassCard>
                        <p className="text-white/80 leading-relaxed">
                            I'm a passionate and driven software developer with a keen interest in crafting elegant solutions and intuitive user experiences. My journey through Electronics and Communication Engineering has provided me with a strong analytical foundation, which I now apply to the world of software. I thrive on learning new technologies and am particularly excited by the creative possibilities in Python development and modern front-end frameworks. My goal is to build applications that are not only functional but also delightful to use.
                        </p>
                    </GlassCard>
                </div>
                <div className="md:col-span-1">
                     <GlassCard className="text-center">
                        <GraduationCapIcon />
                        <h3 className="text-xl font-semibold mb-2">Education</h3>
                        <p className="text-white/80">Vignan’s Institute of Information Technology</p>
                        <p className="text-sm text-white/60">B.Tech, ECE | CGPA: 7.32</p>
                    </GlassCard>
                </div>
            </div>
        </section>

        {/* Section Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent my-16 md:my-24"></div>

        {/* --- Experience Section --- */}
        <section id="experience" className="scroll-mt-24">
          <h2 className="text-3xl font-bold text-center mb-12 tracking-wide">Experience</h2>
          <div className="space-y-8">
            <GlassCard>
                <div className="flex items-start">
                    <BriefcaseIcon />
                    <div>
                        <h3 className="text-xl font-semibold">Python Developer</h3>
                        <p className="text-white/80">TechOctanet Services Pvt. Ltd</p>
                        <p className="text-sm text-white/60">May – Jun 2024</p>
                    </div>
                </div>
            </GlassCard>
            <GlassCard>
                <div className="flex items-start">
                    <BriefcaseIcon />
                    <div>
                        <h3 className="text-xl font-semibold">Front-End UI Development (ReactJS)</h3>
                        <p className="text-white/80">Sense Semiconductor & IT Solutions Pvt. Ltd</p>
                        <p className="text-sm text-white/60">May – Jul 2025</p>
                    </div>
                </div>
            </GlassCard>
          </div>
        </section>

        {/* Section Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent my-16 md:my-24"></div>

        {/* --- Projects Section --- */}
        <section id="projects" className="scroll-mt-24">
          <h2 className="text-3xl font-bold text-center mb-12 tracking-wide">Projects</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <GlassCard className="flex flex-col">
              <h3 className="text-xl font-semibold mb-2">ATM Simulation (Python)</h3>
              <p className="text-white/80 flex-grow">A command-line application that simulates core ATM functionalities, including balance inquiry, withdrawals, and deposits, demonstrating object-oriented programming principles.</p>
              <div className="mt-4 text-xs text-white/60 font-mono">Python | OOP</div>
            </GlassCard>
            <GlassCard className="flex flex-col">
              <h3 className="text-xl font-semibold mb-2">Smart Home Dashboard (UI/UX)</h3>
              <p className="text-white/80 flex-grow">A conceptual design for a smart home control center. Features a central UI with intuitive toggles, data visualization graphs, and both dark/light mode themes.</p>
              <div className="mt-4 text-xs text-white/60 font-mono">UI/UX Design | Figma</div>
            </GlassCard>
          </div>
        </section>

        {/* Section Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent my-16 md:my-24"></div>
        
        {/* --- Skills & Certifications Section --- */}
        <section id="skills" className="scroll-mt-24">
            <h2 className="text-3xl font-bold text-center mb-12 tracking-wide">Skills & Certifications</h2>
            <div className="grid md:grid-cols-2 gap-8">
                <GlassCard>
                    <h3 className="text-xl font-semibold mb-4 flex items-center"><CodeIcon />Skills</h3>
                    <div className="flex flex-wrap gap-3">
                        {['Python', 'C', 'C++', 'HTML', 'CSS', 'UI/UX'].map(skill => (
                            <span key={skill} className="bg-white/10 text-white/90 px-3 py-1 rounded-full text-sm">{skill}</span>
                        ))}
                    </div>
                </GlassCard>
                <GlassCard>
                    <h3 className="text-xl font-semibold mb-4 flex items-center"><CertificateIcon />Certifications</h3>
                    <ul className="space-y-2 text-white/80">
                        <li>Cisco Cybersecurity</li>
                        <li>Python Programming (Coursera)</li>
                        <li>AI for Beginners (HP LIFE)</li>
                        <li>IoT (edX)</li>
                    </ul>
                </GlassCard>
            </div>
        </section>

        {/* Section Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent my-16 md:my-24"></div>

        {/* --- Contact Section --- */}
        <section id="contact" className="text-center scroll-mt-24">
          <h2 className="text-3xl font-bold mb-4 tracking-wide">Get In Touch</h2>
          <p className="text-white/70 max-w-lg mx-auto mb-8">
            I'm currently seeking new opportunities and would love to connect. Feel free to reach out!
          </p>
          <div className="flex justify-center gap-6 mb-8">
            <a href="https://github.com/bhuvi904" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.2)] transform hover:-translate-y-1"><GithubIcon /></a>
            <a href="https://linkedin.com/in/doddi-bhuvanesh-896364284" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.2)] transform hover:-translate-y-1"><LinkedinIcon /></a>
            <a href="mailto:doddibhuvanesh904@gmail.com" className="p-3 bg-white/10 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.2)] transform hover:-translate-y-1"><MailIcon /></a>
            <a href="tel:+918885859298" className="p-3 bg-white/10 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.2)] transform hover:-translate-y-1"><PhoneIcon /></a>
          </div>
           <div className="text-sm text-white/50">
                doddibhuvanesh904@gmail.com
            </div>
        </section>
      </main>

      <footer className="text-center py-8 text-white/40 text-sm">
        <p>&copy; {new Date().getFullYear()} Doddi Bhuvanesh. Designed with a futuristic touch.</p>
      </footer>
    </div>
  );
}
