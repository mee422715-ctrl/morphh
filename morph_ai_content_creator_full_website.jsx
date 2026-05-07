export default function MorphWebsite() {
  return (
    <div className="min-h-screen bg-[#f4f7fb] text-[#161616] overflow-hidden relative font-sans">
      <style>{`
        * {
          box-sizing: border-box;
          font-family: Inter, sans-serif;
        }

        body {
          margin: 0;
          padding: 0;
          overflow-x: hidden;
        }

        .bg-grid {
          position: fixed;
          inset: 0;
          background-image: url('/mnt/data/web-background.png');
          background-size: cover;
          background-position: center;
          opacity: 0.95;
          z-index: 0;
        }

        .glass {
          background: rgba(255,255,255,0.75);
          backdrop-filter: blur(18px);
          border: 1px solid rgba(255,255,255,0.6);
          box-shadow: 0 10px 40px rgba(0,0,0,0.08);
        }

        .gradient-btn {
          background: linear-gradient(90deg,#00C2FF,#7A00FF);
          transition: 0.3s ease;
        }

        .gradient-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(122,0,255,0.25);
        }

        .sidebar-link:hover {
          background: rgba(122,0,255,0.08);
          color: #7A00FF;
        }
      `}</style>

      <div className="bg-grid"></div>

      <AppContent />
    </div>
  )
}

import React, { useState } from 'react'

function AppContent() {
  const [page, setPage] = useState('landing')
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    role: '',
    objectives: [],
    age: [18, 45],
    gender: '',
    location: '',
    interests: '',
    product: '',
    links: ''
  })

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const toggleObjective = (value) => {
    const current = formData.objectives

    if (current.includes(value)) {
      updateField('objectives', current.filter(i => i !== value))
    } else {
      updateField('objectives', [...current, value])
    }
  }

  const Logo = () => (
    <img
      src="/mnt/data/final-morph.jpg"
      alt="Morph Logo"
      className="w-[230px] object-contain"
    />
  )

  const Wrapper = ({ children }) => (
    <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
      <div className="glass rounded-[36px] w-full max-w-2xl p-8 md:p-12">
        {children}
      </div>
    </div>
  )

  if (page === 'landing') {
    return (
      <Wrapper>
        <div className="flex flex-col items-center text-center gap-6">
          <Logo />

          <div>
            <h1 className="text-5xl font-black mb-4 leading-tight">
              AI Powered
              <span className="bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent"> Content Creation</span>
            </h1>

            <p className="text-gray-600 text-lg leading-8 max-w-xl mx-auto">
              Create campaigns, generate ad creatives, manage projects, and collaborate with AI-driven creative direction tools designed for modern agencies and brands.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 justify-center pt-4">
            <button
              onClick={() => setPage('login')}
              className="gradient-btn text-white px-8 py-4 rounded-2xl font-semibold text-lg"
            >
              Quick Start
            </button>

            <button
              onClick={() => setPage('login')}
              className="border border-purple-300 text-purple-700 px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-purple-50 transition"
            >
              Manual Start
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 w-full">
            {[
              'AI Creative Direction',
              'Automated Ad Publishing',
              'Smart Project Workspaces'
            ].map((item, i) => (
              <div key={i} className="glass rounded-2xl p-5 text-left">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-600 mb-4"></div>
                <h3 className="font-bold text-lg mb-2">{item}</h3>
                <p className="text-gray-600 text-sm leading-6">
                  Built for agencies, creative directors, and AI-first content production teams.
                </p>
              </div>
            ))}
          </div>

          <div className="flex gap-6 pt-6 text-sm text-gray-600">
            <button onClick={() => setPage('terms')} className="hover:text-purple-700">
              Terms & Conditions
            </button>

            <button onClick={() => setPage('privacy')} className="hover:text-purple-700">
              Privacy Policy
            </button>
          </div>
        </div>
      </Wrapper>
    )
  }

  if (page === 'login') {
    return (
      <Wrapper>
        <div className="flex flex-col gap-8">
          <div className="flex justify-center">
            <Logo />
          </div>

          <div>
            <h2 className="text-4xl font-black mb-2">Welcome Back</h2>
            <p className="text-gray-600">Login to continue building your AI-powered content workflows.</p>
          </div>

          <div className="space-y-5">
            <input
              type="email"
              placeholder="Email Address"
              className="w-full p-4 rounded-2xl border border-gray-200 outline-none focus:border-purple-500"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full p-4 rounded-2xl border border-gray-200 outline-none focus:border-purple-500"
            />
          </div>

          <button
            onClick={() => setPage('intro')}
            className="gradient-btn text-white py-4 rounded-2xl font-bold text-lg"
          >
            Login
          </button>

          <button
            onClick={() => setPage('landing')}
            className="text-gray-500 hover:text-purple-700"
          >
            ← Back to Landing Page
          </button>
        </div>
      </Wrapper>
    )
  }

  if (page === 'intro') {
    return (
      <Wrapper>
        <div className="space-y-8">
          <Logo />

          <div>
            <h2 className="text-4xl font-black mb-3">Let's Get Introduced</h2>
            <p className="text-gray-600">Set up your workspace so we can personalize your AI content experience.</p>
          </div>

          <div className="space-y-5">
            <input
              type="text"
              placeholder="What should we call you?"
              value={formData.name}
              onChange={(e) => updateField('name', e.target.value)}
              className="w-full p-4 rounded-2xl border border-gray-200 outline-none focus:border-purple-500"
            />

            <input
              type="text"
              placeholder="Company Workspace"
              value={formData.company}
              onChange={(e) => updateField('company', e.target.value)}
              className="w-full p-4 rounded-2xl border border-gray-200 outline-none focus:border-purple-500"
            />
          </div>

          <div className="flex justify-between">
            <button
              onClick={() => setPage('login')}
              className="px-6 py-3 rounded-xl border border-gray-300"
            >
              Back
            </button>

            <button
              onClick={() => setPage('role')}
              className="gradient-btn text-white px-8 py-3 rounded-xl font-semibold"
            >
              Create Name & Company Workspace
            </button>
          </div>
        </div>
      </Wrapper>
    )
  }

  if (page === 'role') {
    const roles = ['Creative Director', 'Marketing Manager', 'Medical Agency', 'Content Creator', 'Brand Owner', 'All Others']

    return (
      <Wrapper>
        <div className="space-y-8">
          <Logo />

          <div>
            <h2 className="text-4xl font-black mb-3">What Describes You Best?</h2>
            <p className="text-gray-600">Choose the role that best matches your workflow.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {roles.map((role, i) => (
              <button
                key={i}
                onClick={() => updateField('role', role)}
                className={`p-5 rounded-2xl border text-left transition ${formData.role === role ? 'border-purple-600 bg-purple-50' : 'border-gray-200 bg-white hover:border-purple-300'}`}
              >
                <h3 className="font-bold text-lg">{role}</h3>
                <p className="text-sm text-gray-500 mt-2">
                  {role === 'All Others' ? 'Make Your Agains' : 'AI powered workspace configuration'}
                </p>
              </button>
            ))}
          </div>

          <div className="flex justify-between">
            <button
              onClick={() => setPage('intro')}
              className="px-6 py-3 rounded-xl border border-gray-300"
            >
              Back
            </button>

            <button
              onClick={() => setPage('objective')}
              className="gradient-btn text-white px-8 py-3 rounded-xl font-semibold"
            >
              Next
            </button>
          </div>
        </div>
      </Wrapper>
    )
  }

  if (page === 'objective') {
    const objectives = ['Sales', 'Awareness', 'Engagement', 'Leads']

    return (
      <Wrapper>
        <div className="space-y-8">
          <Logo />

          <div>
            <h2 className="text-4xl font-black mb-3">Objective</h2>
            <p className="text-gray-600">Select the goals you want your AI content strategy to focus on.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {objectives.map((item, i) => (
              <button
                key={i}
                onClick={() => toggleObjective(item)}
                className={`p-5 rounded-2xl border flex items-center justify-between ${formData.objectives.includes(item) ? 'border-purple-600 bg-purple-50' : 'border-gray-200 bg-white'}`}
              >
                <span className="font-semibold">{item}</span>

                <div className={`w-6 h-6 rounded-md border-2 ${formData.objectives.includes(item) ? 'bg-purple-600 border-purple-600' : 'border-gray-300'}`}></div>
              </button>
            ))}
          </div>

          <div className="flex justify-between">
            <button
              onClick={() => setPage('role')}
              className="px-6 py-3 rounded-xl border border-gray-300"
            >
              Back
            </button>

            <button
              onClick={() => setPage('audience')}
              className="gradient-btn text-white px-8 py-3 rounded-xl font-semibold"
            >
              Next
            </button>
          </div>
        </div>
      </Wrapper>
    )
  }

  if (page === 'audience') {
    return (
      <Wrapper>
        <div className="space-y-8">
          <Logo />

          <div>
            <h2 className="text-4xl font-black mb-3">Target Audience</h2>
            <p className="text-gray-600">Tell the AI who your content should reach.</p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="font-semibold block mb-3">Age Range</label>
              <input type="range" min="18" max="65" className="w-full" />
            </div>

            <input
              type="text"
              placeholder="Gender"
              className="w-full p-4 rounded-2xl border border-gray-200 outline-none focus:border-purple-500"
            />

            <input
              type="text"
              placeholder="Location"
              className="w-full p-4 rounded-2xl border border-gray-200 outline-none focus:border-purple-500"
            />

            <textarea
              placeholder="Interests (tags)"
              rows="4"
              className="w-full p-4 rounded-2xl border border-gray-200 outline-none focus:border-purple-500"
            ></textarea>
          </div>

          <div className="flex justify-between">
            <button
              onClick={() => setPage('objective')}
              className="px-6 py-3 rounded-xl border border-gray-300"
            >
              Back
            </button>

            <button
              onClick={() => setPage('product')}
              className="gradient-btn text-white px-8 py-3 rounded-xl font-semibold"
            >
              Next
            </button>
          </div>
        </div>
      </Wrapper>
    )
  }

  if (page === 'product') {
    return (
      <Wrapper>
        <div className="space-y-8">
          <Logo />

          <div>
            <h2 className="text-4xl font-black mb-3">Product / Service</h2>
            <p className="text-gray-600">Describe your product or upload files to generate AI-powered content.</p>
          </div>

          <textarea
            rows="6"
            placeholder="Describe your product or service"
            className="w-full p-4 rounded-2xl border border-gray-200 outline-none focus:border-purple-500"
          ></textarea>

          <div className="border-2 border-dashed border-purple-300 rounded-3xl p-8 text-center bg-white/70">
            <p className="font-semibold mb-3">Upload Creative Files</p>
            <input type="file" className="mx-auto" />
          </div>

          <input
            type="text"
            placeholder="Optional Links"
            className="w-full p-4 rounded-2xl border border-gray-200 outline-none focus:border-purple-500"
          />

          <div className="flex justify-between">
            <button
              onClick={() => setPage('audience')}
              className="px-6 py-3 rounded-xl border border-gray-300"
            >
              Back
            </button>

            <button
              onClick={() => setPage('dashboard')}
              className="gradient-btn text-white px-8 py-3 rounded-xl font-semibold"
            >
              Finish Setup
            </button>
          </div>
        </div>
      </Wrapper>
    )
  }

  if (page === 'terms') {
    return (
      <LegalPage
        title="Terms & Conditions"
        back={() => setPage('landing')}
        logo={<Logo />}
        content={[
          'Morph AI provides AI-assisted content creation and creative direction services for agencies, brands, and content teams.',
          'Users are responsible for all uploaded files, brand assets, and generated content published through the platform.',
          'The platform may use machine learning models to optimize ad creatives, scripts, captions, and visual direction.',
          'Users agree not to upload copyrighted or illegal content without proper authorization.',
          'Subscription plans, agency workspaces, and premium AI features may require recurring payments.',
          'Morph AI reserves the right to suspend accounts involved in fraudulent, abusive, or harmful activity.'
        ]}
      />
    )
  }

  if (page === 'privacy') {
    return (
      <LegalPage
        title="Privacy Policy"
        back={() => setPage('landing')}
        logo={<Logo />}
        content={[
          'Morph AI collects account information, uploaded creative assets, and workspace activity to improve platform functionality.',
          'Uploaded files are securely stored and processed using encrypted systems.',
          'The platform may analyze audience targeting data to improve AI-generated content recommendations.',
          'Morph AI does not sell private user data to third-party advertisers.',
          'Cookies and analytics may be used to personalize user experience and optimize platform performance.',
          'Users can request account deletion and data removal through the support system.'
        ]}
      />
    )
  }

  if (page === 'dashboard') {
    return (
      <div className="relative z-10 min-h-screen p-5 md:p-8">
        <div className="glass rounded-[36px] min-h-[calc(100vh-40px)] p-5 md:p-8 flex gap-6">

          <div className="w-[300px] hidden lg:flex flex-col border-r border-white/40 pr-6">
            <div className="pb-8">
              <Logo />
            </div>

            <div className="space-y-2">
              <SidebarLink label="General" />
              <SidebarLink label="Search" />
              <SidebarLink label="All Agencies" />
              <SidebarLink label="Medical" />
              <SidebarLink label="Marketing" />
              <SidebarLink label="Marketing Manager" />
              <SidebarLink label="Creative Director" />
            </div>

            <div className="mt-auto glass rounded-3xl p-5">
              <h3 className="font-black text-lg mb-2">AI Workspace</h3>
              <p className="text-sm text-gray-600 leading-6">
                Generate scripts, captions, visuals, campaign concepts, and content plans instantly.
              </p>
            </div>
          </div>

          <div className="flex-1 flex flex-col gap-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-4xl font-black">Welcome, {formData.name || 'Creator'}</h1>
                <p className="text-gray-600 mt-2">Manage your AI content projects and creative production workflows.</p>
              </div>

              <div className="flex gap-3">
                <button className="gradient-btn text-white px-6 py-3 rounded-2xl font-semibold">
                  Quick Start
                </button>

                <button className="border border-purple-300 text-purple-700 px-6 py-3 rounded-2xl font-semibold bg-white/80">
                  Manual Start
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

              <div className="xl:col-span-2 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {[
                    ['Generated Content', '128 Projects'],
                    ['AI Campaigns', '47 Active'],
                    ['Client Workspaces', '19 Companies'],
                    ['Pending Reviews', '12 Items']
                  ].map((item, i) => (
                    <div key={i} className="glass rounded-3xl p-6">
                      <p className="text-gray-500 mb-2">{item[0]}</p>
                      <h3 className="text-3xl font-black">{item[1]}</h3>
                    </div>
                  ))}
                </div>

                <div className="glass rounded-3xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-2xl font-black">Upcoming Deadlines</h2>
                      <p className="text-gray-500 mt-1">Track important creative delivery dates.</p>
                    </div>

                    <button className="text-purple-700 font-semibold">View All</button>
                  </div>

                  <div className="space-y-4">
                    {[
                      ['Hospital Awareness Campaign', 'Tomorrow'],
                      ['Fashion Summer Reels', 'In 2 Days'],
                      ['AI Product Launch', 'Next Week'],
                      ['Creative Director Review', 'Friday']
                    ].map((project, i) => (
                      <div key={i} className="bg-white/80 rounded-2xl p-5 flex items-center justify-between">
                        <div>
                          <h4 className="font-bold">{project[0]}</h4>
                          <p className="text-gray-500 text-sm mt-1">Deadline: {project[1]}</p>
                        </div>

                        <button className="gradient-btn text-white px-5 py-2 rounded-xl text-sm">
                          Open
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="glass rounded-3xl p-6">
                  <h2 className="text-2xl font-black mb-6">Projects</h2>

                  <div className="space-y-4">
                    <ProjectItem name="Morph Medical" color="bg-green-500" />
                    <ProjectItem name="Vision Marketing" color="bg-green-500" />
                    <ProjectItem name="Future Labs" color="bg-orange-400" />
                    <ProjectItem name="Agency X" color="bg-red-500" />
                  </div>
                </div>

                <div className="glass rounded-3xl p-6">
                  <h2 className="text-2xl font-black mb-4">Workspace Info</h2>

                  <div className="space-y-4 text-sm">
                    <Info label="Company" value={formData.company || 'Morph Studio'} />
                    <Info label="Role" value={formData.role || 'Creative Director'} />
                    <Info label="Objectives" value={formData.objectives.join(', ') || 'Awareness'} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

function SidebarLink({ label }) {
  return (
    <button className="sidebar-link flex items-center gap-3 w-full p-4 rounded-2xl text-left font-medium transition">
      <div className="w-3 h-3 rounded-full bg-gradient-to-r from-cyan-400 to-purple-600"></div>
      {label}
    </button>
  )
}

function ProjectItem({ name, color }) {
  return (
    <div className="bg-white/80 rounded-2xl p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className={`w-3 h-3 rounded-full ${color}`}></div>
        <span className="font-semibold">{name}</span>
      </div>

      <button className="text-sm text-purple-700 font-semibold">
        Open
      </button>
    </div>
  )
}

function Info({ label, value }) {
  return (
    <div className="bg-white/80 rounded-2xl p-4">
      <p className="text-gray-500 mb-1">{label}</p>
      <h4 className="font-bold">{value}</h4>
    </div>
  )
}

function LegalPage({ title, content, back, logo }) {
  return (
    <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
      <div className="glass rounded-[36px] w-full max-w-4xl p-8 md:p-12">
        <div className="flex flex-col gap-8">
          {logo}

          <div>
            <h1 className="text-5xl font-black mb-4">{title}</h1>
            <p className="text-gray-600 text-lg">
              Updated for a realistic AI content creation and advertising platform.
            </p>
          </div>

          <div className="space-y-5">
            {content.map((item, i) => (
              <div key={i} className="bg-white/70 rounded-2xl p-5 border border-white/60">
                <p className="leading-8 text-gray-700">{item}</p>
              </div>
            ))}
          </div>

          <button
            onClick={back}
            className="gradient-btn text-white px-8 py-4 rounded-2xl font-semibold w-fit"
          >
            Back To Landing Page
          </button>
        </div>
      </div>
    </div>
  )
}
