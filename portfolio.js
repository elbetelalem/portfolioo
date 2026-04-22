[4/22/2026 9:21 AM] ✨: import { useState } from "react";
import { Menu, X, Mail, Phone, Download, ExternalLink, Code, Lightbulb, Briefcase, TrendingUp, GraduationCap, Award, Github, Linkedin } from "lucide-react";
import { Button } from "./components/ui/button";
import { Card } from "./components/ui/card";
import { Input } from "./components/ui/input";
import { Textarea } from "./components/ui/textarea";
import { Dialog, DialogContent } from "./components/ui/dialog";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState<string | null>(null);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  const services = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Web Development",
      description: "Building responsive and modern web applications using HTML, CSS, JavaScript and modern frameworks."
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: "Software Development",
      description: "Creating efficient software solutions using Java, C++, and applying strong OOP principles."
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Problem Solving",
      description: "Analyzing complex problems and implementing optimal solutions using data structures and algorithms."
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Digital Marketing",
      description: "Learning social media marketing, content creation, and brand promotion strategies."
    }
  ];

  const skills = [
    { category: "Programming", items: ["Java", "C++"] },
    { category: "Web Technologies", items: ["HTML", "CSS", "JavaScript"] },
    { category: "Core Concepts", items: ["Data Structures & Algorithms", "Object-Oriented Programming"] },
    { category: "Networking", items: ["Data Communication", "Wireless Communication"] },
    { category: "Other", items: ["Embedded Systems", "Basic AI"] }
  ];

  const certificates = [
    {
      title: "ICOG Anyone Can Code Certificate",
      image: "/src/imports/photo_2026-04-22_09-11-56.jpg",
      issuer: "ICOG Anyone Can Code"
    },
    {
      title: "Digital Marketing Certificate",
      image: "/src/imports/photo_2026-04-22_09-12-12.jpg",
      issuer: "Golden Sales & Marketing Institute"
    },
    {
      title: "ASTU STEM Robotics Certificate",
      image: "/src/imports/photo_2026-04-22_09-12-21.jpg",
      issuer: "Addis Ababa Science and Technology University"
    }
  ];

  return (
    <div className="dark min-h-screen bg-[#0a0a0a] text-gray-100">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-lg border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <span className="text-white font-bold">EA</span>
              </div>
              <span className="text-xl font-semibold hidden sm:block">Elbetel Alem</span>
            </div>
[4/22/2026 9:21 AM] ✨: {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection("home")} className="hover:text-blue-400 transition-colors">Home</button>
              <button onClick={() => scrollToSection("about")} className="hover:text-blue-400 transition-colors">About</button>
              <button onClick={() => scrollToSection("skills")} className="hover:text-blue-400 transition-colors">Skills</button>
              <button onClick={() => scrollToSection("projects")} className="hover:text-blue-400 transition-colors">Projects</button>
              <button onClick={() => scrollToSection("certificates")} className="hover:text-blue-400 transition-colors">Certificates</button>
              <button onClick={() => scrollToSection("contact")} className="hover:text-blue-400 transition-colors">Contact</button>
            </div>

            <div className="hidden md:block">
              <Button onClick={() => scrollToSection("contact")} className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                Let's Talk
              </Button>
            </div>

            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-[#0a0a0a] border-t border-gray-800">
            <div className="px-4 py-4 space-y-3">
              <button onClick={() => scrollToSection("home")} className="block w-full text-left py-2 hover:text-blue-400">Home</button>
              <button onClick={() => scrollToSection("about")} className="block w-full text-left py-2 hover:text-blue-400">About</button>
              <button onClick={() => scrollToSection("skills")} className="block w-full text-left py-2 hover:text-blue-400">Skills</button>
              <button onClick={() => scrollToSection("projects")} className="block w-full text-left py-2 hover:text-blue-400">Projects</button>
              <button onClick={() => scrollToSection("certificates")} className="block w-full text-left py-2 hover:text-blue-400">Certificates</button>
              <button onClick={() => scrollToSection("contact")} className="block w-full text-left py-2 hover:text-blue-400">Contact</button>
              <Button onClick={() => scrollToSection("contact")} className="w-full bg-gradient-to-r from-blue-500 to-purple-600">
                Let's Talk
              </Button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-blue-400">I am Elbetel Alem</p>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Aspiring Software <br />
                <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                  Developer
                </span>
              </h1>
              <p className="text-gray-400 text-lg">
                Passionate about software development, problem solving, and building real-world applications.
                Currently seeking internship opportunities to gain practical experience.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                  <Download className="w-4 h-4 mr-2" />
                  Download CV
                </Button>
                <Button onClick={() => scrollToSection("projects")} variant="outline" className="border-gray-700 hover:bg-gray-800">
                  View Projects
                </Button>
              </div>
            </div>
[4/22/2026 9:21 AM] ✨: <div className="flex justify-center">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur-2xl opacity-20"></div>
                <img
                  src="/src/imports/photo_2026-04-22_09-13-47.jpg"
                  alt="Elbetel Alem Profile"
                  className="relative w-80 h-80 object-cover rounded-full border-4 border-gray-800"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What I Do Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">What I Do</h2>
            <p className="text-gray-400">My areas of expertise and interest</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Card
                key={index}
                className="p-6 bg-[#1a1a1a] border-gray-800 hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/10"
              >
                <div className="text-blue-400 mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-gray-400 text-sm">{service.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold mb-6">About Me</h2>
              <p className="text-gray-400 mb-6 leading-relaxed">
                I am a 3rd year Computer Science student at Hawassa University with a strong passion for
                software development and technology. My journey in tech has been driven by curiosity and
                a desire to build solutions that make a difference.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Through my studies and various projects, I have developed a solid foundation in programming,
                data structures, and software engineering principles. I am eager to apply my knowledge in
                real-world scenarios through internship opportunities.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-6">My Approach</h3>
              <div className="space-y-4">
                <Card className="p-4 bg-[#1a1a1a] border-gray-800">
                  <h4 className="font-semibold mb-2">Understand Problems</h4>
                  <p className="text-gray-400 text-sm">Thoroughly analyze requirements before jumping into code</p>
                </Card>
                <Card className="p-4 bg-[#1a1a1a] border-gray-800">
                  <h4 className="font-semibold mb-2">Write Clean Code</h4>
                  <p className="text-gray-400 text-sm">Focus on readable, maintainable, and well-documented code</p>
                </Card>
                <Card className="p-4 bg-[#1a1a1a] border-gray-800">
                  <h4 className="font-semibold mb-2">Build Scalable Solutions</h4>
                  <p className="text-gray-400 text-sm">Design systems that can grow and adapt to changing needs</p>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Experience</h2>
[4/22/2026 9:21 AM] ✨: <div className="space-y-6 max-w-3xl mx-auto">
            <Card className="p-6 bg-[#1a1a1a] border-gray-800 hover:border-blue-500/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                  <Code className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Coding Assistant</h3>
                  <p className="text-blue-400 text-sm mb-3">ICOG Anyone Can Code Program</p>
                  <p className="text-gray-400">
                    Assisted students in learning programming basics and problem solving.
                    Helped beginners understand core programming concepts and debugging techniques.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-[#1a1a1a] border-gray-800 hover:border-blue-500/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Digital Marketing Learner</h3>
                  <p className="text-purple-400 text-sm mb-3">Self-Learning</p>
                  <ul className="text-gray-400 space-y-2">
                    <li>• Studying social media marketing, content creation, and branding</li>
                    <li>• Learning how to promote products and engage audiences</li>
                    <li>• Applying knowledge to business ideas like skincare promotion</li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 bg-gradient-to-br from-blue-500/10 to-purple-600/10 border-blue-500/20 text-center">
              <div className="text-5xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">01+</div>
              <p className="text-gray-400">Projects Completed</p>
            </Card>
            <Card className="p-8 bg-gradient-to-br from-purple-500/10 to-pink-600/10 border-purple-500/20 text-center">
              <div className="text-5xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">03+</div>
              <p className="text-gray-400">Certifications</p>
            </Card>
            <Card className="p-8 bg-gradient-to-br from-pink-500/10 to-blue-600/10 border-pink-500/20 text-center">
              <div className="text-5xl font-bold mb-2 bg-gradient-to-r from-pink-400 to-blue-600 bg-clip-text text-transparent">∞</div>
              <p className="text-gray-400">Learning Areas</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Technical Skills</h2>
[4/22/2026 9:21 AM] ✨: <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skillGroup, index) => (
              <Card key={index} className="p-6 bg-[#1a1a1a] border-gray-800 hover:border-blue-500/50 transition-all duration-300">
                <h3 className="text-xl font-semibold mb-4 text-blue-400">{skillGroup.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-gray-800 rounded-full text-sm border border-gray-700 hover:border-blue-500/50 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Projects</h2>

          <div className="max-w-2xl mx-auto">
            <Card className="p-8 bg-[#1a1a1a] border-gray-800 hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/10 group">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                  <Briefcase className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold mb-2 group-hover:text-blue-400 transition-colors">
                    Contact Management System
                  </h3>
                  <p className="text-blue-400 text-sm mb-3">Group Project</p>
                </div>
              </div>
              <p className="text-gray-400 mb-4">
                Developed a comprehensive system to store, search, and manage contacts efficiently.
                Contributed to coding, debugging, and system design using advanced data structures.
                The project showcases strong problem-solving skills and teamwork in building practical software solutions.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-sm">Data Structures</span>
                <span className="px-3 py-1 bg-purple-500/10 text-purple-400 rounded-full text-sm">System Design</span>
                <span className="px-3 py-1 bg-pink-500/10 text-pink-400 rounded-full text-sm">Team Collaboration</span>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section id="certificates" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Certificates</h2>
[4/22/2026 9:21 AM] ✨: <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certificates.map((cert, index) => (
              <Card
                key={index}
                className="overflow-hidden bg-[#1a1a1a] border-gray-800 hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/10 group cursor-pointer"
                onClick={() => setSelectedCertificate(cert.image)}
              >
                <div className="aspect-video overflow-hidden bg-gray-900">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Award className="w-5 h-5 text-blue-400" />
                    <span className="text-blue-400 text-sm">{cert.issuer}</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-4">{cert.title}</h3>
                  <Button
                    variant="outline"
                    className="w-full border-gray-700 hover:bg-gray-800 group-hover:border-blue-500/50"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Certificate
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certificate Modal */}
      <Dialog open={selectedCertificate !== null} onOpenChange={() => setSelectedCertificate(null)}>
        <DialogContent className="max-w-4xl bg-[#1a1a1a] border-gray-800">
          <div className="relative">
            <img
              src={selectedCertificate || ""}
              alt="Certificate"
              className="w-full h-auto rounded-lg"
            />
          </div>
        </DialogContent>
      </Dialog>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Get In Touch</h2>

          <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>

              <Card className="p-4 bg-[#1a1a1a] border-gray-800 hover:border-blue-500/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center">
                    <Mail className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Email</p>
                    <a href="mailto:senaitalem2207@gmail.com" className="hover:text-blue-400 transition-colors">
                      senaitalem2207@gmail.com
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-4 bg-[#1a1a1a] border-gray-800 hover:border-blue-500/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center">
                    <Phone className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Phone</p>
                    <a href="tel:0953406107" className="hover:text-purple-400 transition-colors">
                      0953406107
                    </a>
                  </div>
                </div>
              </Card>
[4/22/2026 9:21 AM] ✨: <div className="pt-6">
                <h4 className="text-lg font-semibold mb-4">Connect with me</h4>
                <div className="flex gap-4">
                  <Button size="icon" variant="outline" className="border-gray-700 hover:bg-gray-800 hover:border-blue-500/50">
                    <Github className="w-5 h-5" />
                  </Button>
                  <Button size="icon" variant="outline" className="border-gray-700 hover:bg-gray-800 hover:border-blue-500/50">
                    <Linkedin className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>

            <div>
              <Card className="p-6 bg-[#1a1a1a] border-gray-800">
                <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm mb-2">Name</label>
                    <Input
                      placeholder="Your name"
                      className="bg-gray-900 border-gray-700 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2">Email</label>
                    <Input
                      type="email"
                      placeholder="your.email@example.com"
                      className="bg-gray-900 border-gray-700 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2">Message</label>
                    <Textarea
                      placeholder="Your message..."
                      rows={5}
                      className="bg-gray-900 border-gray-700 focus:border-blue-500"
                    />
                  </div>
                  <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                    Send Message
                  </Button>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-gray-800 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">
            © 2026 Elbetel Alem. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
