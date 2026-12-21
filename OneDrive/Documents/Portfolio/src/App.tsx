import { useState } from 'react'
import type { FormEvent } from 'react'
import { motion } from 'framer-motion'
import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import Navbar from './components/Navbar'
import { profile, projects, skills } from './data/portfolio'
import passportPhoto from './assets/passport-size.jpeg'

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-10">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-indigo-400">{eyebrow}</p>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
    </div>
  )
}

export default function App() {
  const [filter, setFilter] = useState('All')
  const [formStatus, setFormStatus] = useState('')
  const categories = ['All', ...new Set(projects.map((project) => project.category))]
  const filteredProjects = filter === 'All' ? projects : projects.filter((project) => project.category === filter)

  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') ?? '').trim()
    const email = String(form.get('email') ?? '').trim()
    const subject = String(form.get('subject') ?? '').trim()
    const message = String(form.get('message') ?? '').trim()

    if (!name || !email || !subject || !message) {
      setFormStatus('Please complete every field.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormStatus('Please enter a valid email address.')
      return
    }

    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`
    setFormStatus('Your email application will open with the message prepared.')
  }

  return (
    <div className="overflow-hidden bg-[#090b10] text-slate-300">
      <Navbar />

      <main>
        <section id="home" className="relative flex min-h-screen items-center pt-20">
          <div className="grid-bg pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute left-[12%] top-28 size-72 rounded-full bg-indigo-600/15 blur-[100px]" />
          <div className="section-shell relative grid items-center gap-12 py-20 lg:grid-cols-[1.2fr_.8fr]">
            <motion.div initial="hidden" animate="visible" transition={{ staggerChildren: 0.12 }} variants={{ visible: { transition: { staggerChildren: 0.12 } } }}>
              <motion.p variants={reveal} className="mb-5 flex items-center gap-3 text-sm font-semibold text-indigo-300">
                <span className="h-px w-8 bg-indigo-400" /> FULL STACK DEVELOPER
              </motion.p>
              <motion.h1 variants={reveal} className="max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
                I build digital experiences that feel <span className="text-indigo-400">intuitive.</span>
              </motion.h1>
              <motion.p variants={reveal} className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
                I&apos;m <strong className="font-semibold text-slate-100">{profile.name}</strong>, a Full Stack MERN Developer focused on React, TypeScript, Node.js, MongoDB, and practical AI-powered applications.
              </motion.p>
              <motion.div variants={reveal} className="mt-9 flex flex-wrap gap-4">
                <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-indigo-500 px-6 py-3 font-semibold text-white transition hover:bg-indigo-400">
                  View projects <FiArrowUpRight />
                </a>
                <a href="#education" className="inline-flex items-center gap-2 rounded-full border border-white/12 px-6 py-3 font-semibold text-slate-100 transition hover:border-indigo-400/50 hover:text-indigo-300">
                  About my journey
                </a>
              </motion.div>
              <motion.div variants={reveal} className="mt-9 flex items-center gap-5">
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-xl text-slate-400 transition hover:text-white"><FiGithub /></a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-xl text-slate-400 transition hover:text-white"><FiLinkedin /></a>
              </motion.div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="relative mx-auto aspect-square w-full max-w-[380px]">
              <div className="absolute inset-8 rounded-[2.5rem] border border-indigo-400/20 bg-indigo-500/5" />
              <div className="glass absolute inset-12 overflow-hidden rounded-full">
                <img src={passportPhoto} alt="Paindi Venkata Sai Santhosh" className="h-full w-full object-cover object-[center_18%]" />
              </div>
              <div className="absolute bottom-8 left-0 rounded-2xl border border-white/10 bg-[#11141d] px-5 py-3 shadow-2xl">
                <p className="text-xs text-slate-500">Focus</p>
                <p className="font-semibold text-white">AI + Full Stack</p>
              </div>
              <div className="absolute right-0 top-12 size-3 rounded-full bg-indigo-400 shadow-[0_0_24px_rgba(129,140,248,.9)]" />
            </motion.div>
          </div>
        </section>

        <section id="about" className="py-24">
          <div className="section-shell grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
            <SectionHeading eyebrow="About" title="Building with purpose." />
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={reveal} className="text-lg leading-8 text-slate-400">
              <p>I&apos;m developing into a Full Stack MERN Developer through hands-on projects and continuous learning.</p>
              <p className="mt-5">My interests include full-stack development, system design, and integrating AI into useful applications. I&apos;m building toward roles where strong engineering fundamentals and clear communication matter.</p>
            </motion.div>
          </div>
        </section>

        <section id="skills" className="border-y border-white/6 bg-white/[0.015] py-24">
          <div className="section-shell">
            <SectionHeading eyebrow="Capabilities" title="Skills & tools." />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {skills.map((group, index) => (
                <motion.article key={group.category} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="glass rounded-2xl p-6">
                  <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.16em] text-indigo-300">{group.category}</h3>
                  <ul className="space-y-3">
                    {group.items.map((skill) => <li key={skill} className="flex items-center gap-3 text-slate-300"><span className="size-1.5 rounded-full bg-indigo-400" />{skill}</li>)}
                  </ul>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="py-24">
          <div className="section-shell">
            <SectionHeading eyebrow="Selected work" title="Projects." />
            <div className="mb-8 flex flex-wrap gap-2">
              {categories.map((category) => (
                <button key={category} type="button" onClick={() => setFilter(category)} className={`rounded-full border px-4 py-2 text-sm transition ${filter === category ? 'border-indigo-400 bg-indigo-500 text-white' : 'border-white/10 text-slate-400 hover:text-white'}`}>{category}</button>
              ))}
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <motion.article key={project.title} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass group overflow-hidden rounded-2xl">
                  <div className="grid aspect-[16/9] place-items-center border-b border-white/8 bg-gradient-to-br from-indigo-500/15 to-slate-900">
                    {project.placeholder ? <span className="rounded-full border border-dashed border-indigo-300/40 px-4 py-2 text-sm text-indigo-300">Project screenshot needed</span> : <span className="text-4xl font-bold text-white/20">PROJECT</span>}
                  </div>
                  <div className="p-6">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-indigo-400">{project.category}</p>
                    <h3 className="text-xl font-bold text-white">{project.title}</h3>
                    <p className="mt-3 min-h-20 leading-7 text-slate-400">{project.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">{project.technologies.map((tech) => <span key={tech} className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-slate-300">{tech}</span>)}</div>
                    <ul className="mt-5 space-y-2 text-sm text-slate-400">{project.features.map((feature) => <li key={feature}>• {feature}</li>)}</ul>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="border-y border-white/6 bg-white/[0.015] py-24">
          <div className="section-shell grid gap-10 lg:grid-cols-2">
            <div>
              <SectionHeading eyebrow="Experience" title="My journey." />
              <article className="glass rounded-2xl p-6">
                <h3 className="mt-2 text-2xl font-bold text-white">No Experience</h3>
              </article>
            </div>
            <div id="education">
              <SectionHeading eyebrow="Education" title="Learning." />
              <article className="glass rounded-2xl p-6">
                <p className="text-sm text-indigo-300">B.Tech | 2024–2028</p>
                <h3 className="mt-2 text-2xl font-bold text-white">Computer Science &amp; Engineering</h3>
                <p className="mt-2 text-slate-300">Artificial Intelligence &amp; Data Science</p>
                <p className="mt-4 text-slate-400">Parul Institute of Engineering and Technology, Vadodara, Gujarat</p>
              </article>
            </div>
          </div>
        </section>

        <section id="contact" className="py-24">
          <div className="section-shell grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <SectionHeading eyebrow="Contact" title="Let&apos;s work together." />
              <p className="max-w-md leading-8 text-slate-400">Have an opportunity, project, or collaboration in mind? Send a message and I&apos;ll get back to you.</p>
              <a href={`mailto:${profile.email}`} className="mt-6 inline-flex items-center gap-3 text-indigo-300 hover:text-indigo-200"><FiMail /> {profile.email}</a>
            </div>
            <form onSubmit={submitContact} className="glass grid gap-5 rounded-2xl p-6 sm:p-8" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="text-sm text-slate-300">Name<input name="name" required className="mt-2 w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 outline-none transition focus:border-indigo-400" /></label>
                <label className="text-sm text-slate-300">Email<input name="email" type="email" required className="mt-2 w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 outline-none transition focus:border-indigo-400" /></label>
              </div>
              <label className="text-sm text-slate-300">Subject<input name="subject" required className="mt-2 w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 outline-none transition focus:border-indigo-400" /></label>
              <label className="text-sm text-slate-300">Message<textarea name="message" required rows={5} className="mt-2 w-full resize-y rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 outline-none transition focus:border-indigo-400" /></label>
              <button type="submit" className="rounded-lg bg-indigo-500 px-5 py-3 font-semibold text-white transition hover:bg-indigo-400">Prepare email</button>
              {formStatus && <p role="status" className="text-sm text-indigo-300">{formStatus}</p>}
              <p className="text-xs text-slate-500">This form opens your email application. A backend or email service is required for direct on-site submissions.</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/8 py-8">
        <div className="section-shell flex flex-col items-center justify-between gap-4 text-sm text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.shortName}. Built with React &amp; TypeScript.</p>
          <div className="flex gap-5">
            <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-white">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-white">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
