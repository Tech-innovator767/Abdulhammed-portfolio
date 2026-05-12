export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-900 to-blue-900 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-5xl font-bold leading-tight mb-6">
              Abdulhammed Abduljelili Oladapo
            </h1>
            <p className="text-xl mb-6 text-gray-200">
              Cybersecurity Professional • IT Support Specialist • Information Technology Officer
            </p>
            <p className="text-lg text-gray-300 leading-relaxed mb-8">
              Passionate about cybersecurity, information technology, digital transformation, and helping organizations secure and optimize their systems.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="mailto:abdulhammedabduljelilioladapo@gmail.com"
                className="bg-white text-slate-900 px-6 py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 transition"
              >
                Contact Me
              </a>

              <a
                href="#projects"
                className="border border-white px-6 py-3 rounded-2xl font-semibold hover:bg-white hover:text-slate-900 transition"
              >
                View Projects
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-72 h-72 rounded-full bg-white/10 border-4 border-white/20 flex items-center justify-center shadow-2xl">
              <span className="text-7xl font-bold">AO</span>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-8">About Me</h2>

          <div className="bg-white rounded-3xl shadow-lg p-8 leading-8 text-lg">
            <p>
              I am a Computer Science graduate and aspiring cybersecurity professional with experience in information technology, technical support, administrative operations, and digital security.
            </p>

            <p className="mt-6">
              Currently serving as a Computer Information Technology and Security Officer at Harmony Breakthrough Finance Company Limited, I contribute to system management, technical support, and organizational data protection.
            </p>

            <p className="mt-6">
              I am passionate about helping organizations improve operational efficiency, strengthen digital security, and solve technical challenges using modern technology solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-20 px-6 bg-slate-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-10">Technical Skills</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              'Cybersecurity Fundamentals',
              'Network Security',
              'Microsoft Office Suite',
              'Technical Support',
              'Data Analysis',
              'Computer Maintenance',
              'Google Workspace',
              'System Troubleshooting',
              'Administrative Support',
            ].map((skill, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition"
              >
                <h3 className="font-semibold text-lg">{skill}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-10">Professional Experience</h2>

          <div className="space-y-8">
            <div className="bg-white rounded-3xl shadow-lg p-8 border-l-8 border-blue-800">
              <h3 className="text-2xl font-bold">
                Computer Information Technology and Security Officer
              </h3>
              <p className="text-blue-700 font-semibold mt-2">
                Harmony Breakthrough Finance Company Limited • January 2026 – Present
              </p>

              <ul className="list-disc ml-6 mt-4 space-y-2 text-gray-700">
                <li>Monitor and maintain organizational IT infrastructure.</li>
                <li>Support cybersecurity and information protection activities.</li>
                <li>Provide technical support and troubleshooting assistance.</li>
                <li>Assist in maintaining system security and operational efficiency.</li>
              </ul>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 border-l-8 border-slate-800">
              <h3 className="text-2xl font-bold">
                Admission Officer Assistant (NYSC)
              </h3>
              <p className="text-slate-700 font-semibold mt-2">
                The Polytechnic Ibadan • 2024 – 2025
              </p>

              <ul className="list-disc ml-6 mt-4 space-y-2 text-gray-700">
                <li>Managed student clearance and admission support services.</li>
                <li>Conducted document verification and CBT coordination.</li>
                <li>Provided administrative and technical support.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20 px-6 bg-slate-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-10">Projects & Achievements</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-4">Cybersecurity Learning Projects</h3>
              <p className="text-gray-700 leading-7">
                Completed cybersecurity research and practical learning projects focused on network protection, cybersecurity awareness, and information security best practices.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-4">Administrative & Technical Support</h3>
              <p className="text-gray-700 leading-7">
                Supported administrative operations, data verification, and technical troubleshooting during NYSC service at The Polytechnic Ibadan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-10">Education</h2>

          <div className="bg-white rounded-3xl shadow-lg p-8">
            <h3 className="text-2xl font-bold">
              Federal Polytechnic Ede, Osun State
            </h3>
            <p className="text-gray-700 mt-2 text-lg">
              Higher National Diploma (HND) in Computer Science
            </p>
            <p className="text-gray-500 mt-1">2021 – 2023</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-slate-900 text-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Let’s Connect</h2>

          <p className="text-lg text-gray-300 mb-10">
            I am open to opportunities in cybersecurity, IT support, technical operations, and digital transformation projects.
          </p>

          <div className="space-y-4 text-lg">
            <p>📧 abdulhammedabduljelilioladapo@gmail.com</p>
            <p>📞 +2349038380480</p>
            <p>📍 Ibadan, Oyo State, Nigeria</p>
          </div>
        </div>
      </section>
    </div>
  )
}
