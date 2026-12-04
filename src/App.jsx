import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, MotionConfig, useScroll, useReducedMotion } from 'motion/react'
import {
  ArrowUpRight, ArrowUp, Phone, MapPin, X, Menu, Check, Send,
  Code2, BrainCircuit, Sparkles, Database, Layers, Wrench, GraduationCap, Briefcase, Handshake, Cloud, Cpu, Headset,
} from 'lucide-react'
import {
  PROFILE, COMPANY, COMPANY_SERVICES, COMPANY_PRINCIPLES, HERO, NAV_LINKS, ABOUT, SKILL_GROUPS, PROJECTS, PLANNED_PROJECTS, EDUCATION, EXPERIENCE,
} from './data/content'
import profileImg from './assets/images/profile.webp'
import { SITE } from '../site/config'
import { GithubIcon, WhatsAppIcon, FiverrIcon, GmailIcon, LinkedInIcon } from './components/BrandIcons'

const BRAND = { GitHub: '#FFFFFF', LinkedIn: '#0A66C2', Email: '#EA4335', WhatsApp: '#25D366', Fiverr: '#1DBF73' } // original brand colours
const ICONS = { Code2, BrainCircuit, Sparkles, Database, Layers, Wrench, MapPin, GraduationCap, Briefcase, Handshake, Cloud, Cpu, Headset }
const Icon = ({ name, ...p }) => { const C = ICONS[name] || Sparkles; return <C aria-hidden="true" {...p} /> }
const isExternal = (href) => href.startsWith('http')
const NEW_TAB = { target: '_blank', rel: 'noopener noreferrer' }

// Optional screenshots: src/assets/projects/<project-key>.webp|png|jpg (see the README in that folder).
const SHOTS = import.meta.glob('./assets/projects/*.{webp,png,jpg,jpeg}', { eager: true, query: '?url', import: 'default' })
const shotFor = (key) => Object.entries(SHOTS).find(([path]) => path.split('/').pop().replace(/\.\w+$/, '') === key)?.[1]

/* ---------- primitives ---------- */
// Editorial layout: title column on the left (desktop), content on the right. `wide` stacks them for dense content.
const Section = ({ id, eyebrow, title, intro, wide, children }) => (
  <section id={id} aria-labelledby={`${id}-title`} className="relative mx-auto max-w-6xl px-5 py-20 sm:py-28">
    <div className={wide ? '' : 'grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12'}>
      <div className={wide ? 'mb-10 max-w-3xl' : 'lg:col-span-4'}>
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={`${id}-title`} className="mt-4 text-3xl text-white sm:text-4xl">{title}</h2>
        {intro && <p className="mt-4 text-zinc-400">{intro}</p>}
      </div>
      <div className={wide ? '' : 'lg:col-span-8'}>{children}</div>
    </div>
  </section>
)

/* ---------- navigation ---------- */
function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const btn = useRef(null)
  const { scrollYProgress } = useScroll()
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    NAV_LINKS.forEach(({ href }) => { const el = document.querySelector(href); el && io.observe(el) })
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    if (!open) return
    const k = (e) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus() } }
    document.addEventListener('keydown', k)
    return () => document.removeEventListener('keydown', k)
  }, [open])
  const link = (cur) => `relative rounded-full px-3 py-2 text-sm transition ${cur ? 'text-white' : 'text-zinc-400 hover:text-white'}`
  const items = NAV_LINKS.filter((l) => l.href !== '#home' && l.href !== '#contact')
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/95">
      <motion.div style={{ scaleX: scrollYProgress }} className="absolute inset-x-0 bottom-0 h-px origin-left bg-accent" aria-hidden="true" />
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#home" className="flex items-center gap-2.5 text-white" aria-label={`${COMPANY.name} — home`}>
          <img src={COMPANY.mark} width="40" height="32" alt="" className="h-8 w-auto" />
          <span className="text-lg font-extrabold tracking-wide">NOVIQO</span>
          <span className="hidden text-[11px] font-medium uppercase tracking-[0.3em] text-zinc-400 lg:inline">Technologies</span>
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {items.map((l) => (
            <li key={l.href}>
              <a href={l.href} aria-current={active === l.href.slice(1) ? 'true' : undefined} className={link(active === l.href.slice(1))}>
                {l.label}
                {active === l.href.slice(1) && <motion.span layoutId="nav-ind" aria-hidden="true" className="absolute inset-x-3 -bottom-[14px] h-px bg-accent" />}
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="btn btn-primary hidden md:inline-flex">Contact Me</a>
        <button ref={btn} className="grid size-11 place-items-center rounded-full md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul id="mobile-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-line bg-ink p-3 md:hidden">
            {items.map((l) => (
              <li key={l.href}><a onClick={() => setOpen(false)} href={l.href} className="block rounded-lg px-4 py-3 text-white hover:bg-white/5">{l.label}</a></li>
            ))}
            <li className="p-2"><a onClick={() => setOpen(false)} href="#contact" className="btn btn-primary w-full">Contact Me</a></li>
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}

/* ---------- hero ---------- */
// Simplified architecture of the real "AI E-Commerce Store Manager" project (LangGraph orchestrating specialised agents over a Shopify store).
const AGENTS = ['Product research', 'SEO', 'Listing generation', 'Customer support', 'Analytics']
function AgentDiagram() {
  const rm = useReducedMotion()
  const y = (i) => 22 + i * 40
  const draw = (d) => ({ initial: { pathLength: rm ? 1 : 0 }, animate: { pathLength: 1 }, transition: { duration: rm ? 0 : 0.8, delay: rm ? 0 : d, ease: 'easeOut' } })
  return (
    <figure className="mt-5">
      <svg viewBox="0 0 440 232" role="img" aria-labelledby="agent-t agent-d" className="h-auto w-full">
        <title id="agent-t">Agent architecture</title>
        <desc id="agent-d">A LangGraph orchestrator routes tasks to five specialised agents (product research, SEO, listing generation, customer support and analytics) that operate on a Shopify store.</desc>
        <rect x="2" y="86" width="96" height="48" rx="10" className="fill-ink stroke-line" />
        <text x="50" y="115" textAnchor="middle" className="fill-zinc-300 font-mono text-[11px]">store task</text>
        <rect x="150" y="76" width="112" height="68" rx="10" className="fill-accent/10 stroke-accent" />
        <text x="206" y="107" textAnchor="middle" className="fill-white text-[13px] font-semibold">LangGraph</text>
        <text x="206" y="125" textAnchor="middle" className="fill-zinc-400 font-mono text-[10px]">orchestrator</text>
        <motion.path d="M98 110 H150" className="stroke-accent" fill="none" strokeWidth="1.5" {...draw(0.2)} />
        {AGENTS.map((a, i) => (
          <g key={a}>
            <motion.path d={`M262 110 C 290 110, 290 ${y(i) + 14}, 318 ${y(i) + 14}`} className="stroke-accent/60" fill="none" strokeWidth="1.25" {...draw(0.6 + i * 0.12)} />
            <rect x="318" y={y(i)} width="118" height="28" rx="8" className="fill-ink stroke-line" />
            <circle cx="330" cy={y(i) + 14} r="2.5" className="fill-signal" />
            <text x="342" y={y(i) + 18} className="fill-zinc-300 font-mono text-[10px]">{a}</text>
          </g>
        ))}
      </svg>
      <figcaption className="mt-3 border-t border-line pt-3 font-mono text-[11px] text-zinc-500">Founder project: simplified architecture of the AI E-Commerce Store Manager (LangGraph, LangChain, Shopify).</figcaption>
    </figure>
  )
}

function Hero() {
  const social = [
    { Ic: LinkedInIcon, label: 'LinkedIn', href: PROFILE.linkedin, color: BRAND.LinkedIn },
    { Ic: GithubIcon, label: 'GitHub', href: PROFILE.github, color: BRAND.GitHub },
    { Ic: GmailIcon, label: 'Email', href: `mailto:${PROFILE.email}`, color: BRAND.Email },
  ]
  return (
    <section id="home" aria-label="Introduction" className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24">
      <div className="aurora absolute inset-0" aria-hidden="true" /><div className="grid-bg absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-5 lg:grid-cols-[1.15fr_1fr]">
        <div>
          {PROFILE.openToWork && <p className="chip inline-flex items-center gap-2"><span aria-hidden="true" className="size-1.5 rounded-full bg-signal" />Open to new projects</p>}
          <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="mt-6">
            <img src={COMPANY.logo} width="986" height="247" fetchPriority="high" decoding="async" alt={HERO.headline} className="h-auto w-full max-w-[34rem]" />
            <span className="sr-only"> — {HERO.headlineRest}</span>
          </motion.h1>
          <p className="mt-7 max-w-xl text-2xl font-semibold leading-snug text-white sm:text-3xl">{HERO.lead}</p>
          <p className="mt-4 max-w-xl text-lg text-zinc-400">{HERO.support}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#services" className="btn btn-primary">Our Services</a>
            <a href="#projects" className="btn btn-ghost">View Our Work</a>
            <a href="#contact" className="btn btn-ghost">Contact Us</a>
          </div>
          <ul aria-label="Social links" className="mt-8 flex flex-wrap items-center gap-2">
            {social.map(({ Ic, label, href, color }) => (
              <li key={label}>
                <a href={href} {...(isExternal(href) ? NEW_TAB : {})} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm text-zinc-300 transition hover:border-accent/50 hover:text-white">
                  <Ic size={16} aria-hidden="true" style={{ color }} />{label}{isExternal(href) && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-center gap-2 text-sm text-zinc-500"><MapPin size={14} aria-hidden="true" /> {PROFILE.location}</p>
        </div>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="card p-5 sm:p-6">
          <div className="flex items-center gap-4 border-b border-line pb-5">
            <img src={profileImg} width="470" height="470" decoding="async" alt={`${PROFILE.name}, founder of ${COMPANY.name}`} className="size-16 shrink-0 rounded-full border border-line object-cover object-top" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-accent-2">Founder</p>
              <p className="text-lg font-semibold text-white">{PROFILE.name}</p>
              <p className="text-sm text-zinc-400">{COMPANY.founderTitle}</p>
            </div>
          </div>
          <AgentDiagram />
          <ul aria-label="Founder core technologies" className="mt-5 flex flex-wrap gap-2">{HERO.badges.map((b) => <li key={b} className="chip">{b}</li>)}</ul>
        </motion.div>
      </div>
    </section>
  )
}

/* ---------- services ---------- */
const Services = () => (
  <Section id="services" eyebrow="Services" title="IT and technology solutions." wide
    intro="Five service areas, from building the product to automating, running and advising on it.">
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {COMPANY_SERVICES.map((sv) => (
        <li key={sv.key} className="card lift flex flex-col p-6">
          <span className="grid size-11 place-items-center rounded-lg border border-line bg-ink text-accent"><Icon name={sv.icon} size={22} /></span>
          <h3 className="mt-4 text-lg font-semibold text-white">{sv.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">{sv.description}</p>
          {sv.stack.length > 0 && <ul aria-label={`${sv.title} technologies`} className="mt-4 flex flex-wrap gap-2">{sv.stack.map((t) => <li key={t} className="chip">{t}</li>)}</ul>}
          {sv.links.length > 0 && <ul aria-label={`${sv.title} service pages`} className="mt-3 text-sm">{sv.links.map((l) => <li key={l.href}><a href={l.href} className="inline-block py-1.5 text-accent-2 underline underline-offset-4 hover:text-white">{l.label}</a></li>)}</ul>}
        </li>
      ))}
      <li className="flex flex-col justify-between rounded-xl border border-dashed border-line p-6">
        <div>
          <h3 className="text-lg font-semibold text-white">Not sure where to start?</h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">Tell NOVIQO what you are trying to achieve and get a straight answer on what fits.</p>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2"><a href="#contact" className="btn btn-primary">Contact Us</a><a href="/services" className="text-sm text-accent-2 underline underline-offset-4 hover:text-white">All service pages</a></div>
      </li>
    </ul>
  </Section>
)

/* ---------- about the company ---------- */
const About = () => (
  <Section id="about" eyebrow="About" title="About NOVIQO Technologies.">
    <p className="text-base leading-relaxed text-zinc-400 sm:text-lg">
      NOVIQO Technologies is an IT and technology solutions company founded by {PROFILE.name}. It offers web development, cloud solutions, AI &amp; automation, data solutions and IT consulting.
    </p>
    <h3 className="mt-10 text-lg font-semibold text-white">{COMPANY.tagline}</h3>
    <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
      {COMPANY_PRINCIPLES.map((p) => (
        <li key={p.key} className="card p-5">
          <h4 className="font-semibold text-accent-2">{p.title}</h4>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">{p.text}</p>
        </li>
      ))}
    </ul>
  </Section>
)

/* ---------- skills: established vs currently learning ---------- */
const Skills = () => (
  <Section id="skills" eyebrow="Technology" title="Technology and skills." wide
    intro="Solid tags are technologies already used in the projects above. Dashed tags are technologies currently being learned.">
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {SKILL_GROUPS.map((g) => (
        <li key={g.key}>
          <div className="card h-full p-6">
            <Icon name={g.icon} className="text-accent" size={24} />
            <h3 className="mt-4 text-lg font-semibold text-white">{g.title}</h3>
            <p className="mt-1 text-sm text-zinc-500">{g.description}</p>
            {g.items.length > 0 && (
              <>
                <h4 className="mt-5 text-xs font-semibold text-zinc-300">Skills</h4>
                <ul className="mt-2 flex flex-wrap gap-2">{g.items.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
              </>
            )}
            {g.learning?.length > 0 && (
              <>
                <h4 className="mt-5 text-xs font-semibold text-accent-2">Currently learning</h4>
                <ul className="mt-2 flex flex-wrap gap-2">{g.learning.map((s) => <li key={s} className="chip chip-learning">{s}</li>)}</ul>
              </>
            )}
          </div>
        </li>
      ))}
    </ul>
  </Section>
)

/* ---------- projects ---------- */
const pathOf = (url) => { try { return new URL(url).pathname } catch { return url } }

// Architecture overview built only from each project's real features/stack (see `flow` in content.js).
function MiniFlow({ steps }) {
  if (!steps?.length) return null
  return (
    <ol aria-label="Architecture overview" className="flex flex-wrap items-center gap-y-2 rounded-xl border border-line bg-ink p-4 font-mono text-[11px] text-zinc-300">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center">
          <span className="flex items-center gap-2 rounded-md border border-line bg-panel px-2.5 py-1.5"><span aria-hidden="true" className="size-1.5 rounded-full bg-signal" />{s}</span>
          {i < steps.length - 1 && <span aria-hidden="true" className="mx-1 h-px w-4 bg-accent/70 sm:w-6" />}
        </li>
      ))}
    </ol>
  )
}

function ProjectLinks({ p }) {
  const service = p.linkType === 'service' && p.link
  if (!p.demo && !p.github && !service) return null
  return (
    <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
      {p.demo && <a href={p.demo} {...NEW_TAB} className="btn btn-primary">Live demo<span className="sr-only"> for {p.title} (opens in a new tab)</span><ArrowUpRight size={15} aria-hidden="true" /></a>}
      {p.github && <a href={p.github} {...NEW_TAB} className={`btn ${p.demo ? 'btn-ghost' : 'btn-primary'}`}><GithubIcon size={15} aria-hidden="true" />GitHub<span className="sr-only"> repository for {p.title} (opens in a new tab)</span></a>}
      {service && <a href={pathOf(p.link)} className="btn btn-primary">View service<span className="sr-only"> for {p.title}</span><ArrowUpRight size={15} aria-hidden="true" /></a>}
    </div>
  )
}

function ProjectCard({ p, featured }) {
  const src = shotFor(p.key)
  const media = (
    <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-line bg-ink">
      {src
        ? <img src={src} width="1200" height="900" loading="lazy" decoding="async" alt={`Preview of ${p.title}`} className="size-full object-cover" />
        : <div className="grid size-full place-items-center p-4"><MiniFlow steps={p.flow} /></div>}
    </div>
  )
  return (
    <article className={`card lift flex h-full ${featured ? 'flex-col gap-6 p-5 sm:p-6 lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-8' : 'flex-col p-4'}`}>
      {media}
      <div className={`flex min-w-0 flex-1 flex-col ${featured ? '' : 'mt-5'}`}>
        <p className="text-sm font-semibold text-accent-2">{p.kind}</p>
        <h4 className="mt-2 text-xl font-semibold text-white">{p.title}</h4>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">{p.description}</p>
        <dl className="mt-4 space-y-3 text-sm leading-relaxed">
          <div><dt className="font-semibold text-white">Problem solved</dt><dd className="mt-0.5 text-zinc-400">{p.problem}</dd></div>
          <div><dt className="font-semibold text-white">Solution implemented</dt><dd className="mt-0.5 text-zinc-400">{p.solution}</dd></div>
        </dl>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">{p.tags.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
        <details className="group mt-4 text-sm">
          <summary className="inline-flex min-h-11 cursor-pointer items-center text-accent-2 hover:text-white">Key features</summary>
          <ul className="mt-1 space-y-1.5">{p.features.map((f) => <li key={f} className="flex items-start gap-2 text-zinc-400"><Check size={14} aria-hidden="true" className="mt-1 shrink-0 text-accent" />{f}</li>)}</ul>
        </details>
        <ProjectLinks p={p} />
      </div>
    </article>
  )
}

function Projects() {
  const sorted = [...PROJECTS].sort((a, b) => (a.featured ?? 99) - (b.featured ?? 99))
  const tier = (t) => sorted.filter((p) => p.tier === t)
  return (
    <Section id="projects" eyebrow="Work" title="Selected work." wide
      intro="Projects built by founder Usman Ghazanfar. Each lists the problem it solves, how it was solved, the technologies used and where to see it.">
      <h3 className="text-xl font-semibold text-white">Featured projects</h3>
      <div className="mt-5 grid grid-cols-1 gap-5">{tier('featured').map((p) => <ProjectCard key={p.key} p={p} featured />)}</div>

      <h3 className="mt-14 text-xl font-semibold text-white">Supporting projects</h3>
      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">{tier('supporting').map((p) => <ProjectCard key={p.key} p={p} />)}</div>

      <h3 className="mt-14 text-xl font-semibold text-white">Earlier work</h3>
      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">{tier('other').map((p) => <ProjectCard key={p.key} p={p} />)}</div>

      <h3 className="mt-14 text-xl font-semibold text-white">Planned projects</h3>
      <p className="mt-2 max-w-2xl text-sm text-zinc-400">These are planned, not completed. They follow the database and big data technologies currently being learned.</p>
      <ul className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
        {PLANNED_PROJECTS.map((p) => (
          <li key={p.key} className="rounded-xl border border-dashed border-line p-5">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-accent-2"><span aria-hidden="true" className="size-1.5 rounded-full border border-accent-2" />{p.status}</p>
            <h4 className="mt-2 text-lg font-semibold text-white">{p.title}</h4>
            <p className="mt-2 text-sm text-zinc-500">Details will be added when development begins.</p>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-sm"><a href="/portfolio" className="text-accent-2 underline underline-offset-4 hover:text-white">Read the full case studies</a></p>
    </Section>
  )
}

/* ---------- education & experience ---------- */
const Entry = ({ t, label }) => (
  <li className="card p-6">
    <p className="text-sm font-semibold text-accent-2">{t.date}</p>
    <h3 className="mt-2 text-xl font-semibold text-white">{t.title}</h3>
    <p className="text-sm text-zinc-500">{t.place}</p>
    {label && <h4 className="mt-5 text-xs font-semibold text-zinc-300">{label}</h4>}
    <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-zinc-300">{t.bullets.map((b) => <li key={b} className="flex items-start gap-2"><Check size={14} aria-hidden="true" className="mt-1 shrink-0 text-accent" />{b}</li>)}</ul>
  </li>
)
const ABOUT_LABELS = ['Who I am', 'What I build', 'Where I am heading']
const Founder = () => (
  <Section id="founder" eyebrow="Founder" title="Meet the founder." wide>
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[17rem_1fr] lg:gap-12">
      <div>
        <img src={profileImg} width="470" height="470" loading="lazy" decoding="async" alt={`${PROFILE.name}, founder of ${COMPANY.name}`} className="aspect-square w-48 rounded-2xl border border-line object-cover object-top lg:w-full" />
        <p className="mt-4 text-xl font-semibold text-white">{PROFILE.name}</p>
        <p className="text-sm text-accent-2">{COMPANY.founderTitle}</p>
        <p className="mt-1 text-sm text-zinc-500">{PROFILE.title}</p>
      </div>
      <div className="space-y-8">
        <div className="space-y-6">
          {ABOUT.intro.map((p, i) => (
            <div key={i} className="grid gap-2 border-t border-line pt-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
              <h3 className="text-sm font-semibold text-zinc-300">{ABOUT_LABELS[i]}</h3>
              <p className="text-base leading-relaxed text-zinc-400">{p}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-white">At a glance</h3>
            <ul className="mt-4 space-y-3">{ABOUT.highlights.map((h) => <li key={h.text} className="flex items-start gap-3 text-sm text-zinc-300"><Icon name={h.icon} size={18} className="mt-0.5 shrink-0 text-accent" />{h.text}</li>)}</ul>
          </div>
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-white">Technical interests</h3>
            <ul className="mt-4 flex flex-wrap gap-2">{ABOUT.interests.map((i) => <li key={i} className="chip">{i}</li>)}</ul>
          </div>
        </div>
      </div>
    </div>
    <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2">
      <div><h3 className="text-xl font-semibold text-white">Education</h3><ul className="mt-5 space-y-5">{EDUCATION.map((t) => <Entry key={t.key} t={t} label="Coursework areas" />)}</ul></div>
      <div><h3 className="text-xl font-semibold text-white">Experience</h3><ul className="mt-5 space-y-5">{EXPERIENCE.map((t) => <Entry key={t.key} t={t} />)}</ul></div>
    </div>
  </Section>
)

/* ---------- contact ---------- */
const PROJECT_TYPES = [...COMPANY_SERVICES.map((sv) => sv.title), 'Something else']
// Set VITE_CONTACT_ENDPOINT (e.g. a Formspree form URL) to send messages straight from the page. Without it the form
// opens WhatsApp with the message filled in, so it works with zero backend.
const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT
const fieldCls = (bad) => `mt-2 w-full rounded-xl border bg-ink px-4 py-3 text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-accent/50 ${bad ? 'border-red-400' : 'border-line focus:border-accent'}`
const validate = (f) => {
  const e = {}
  if (!f.name.trim()) e.name = 'Enter your name.'
  if (ENDPOINT && !f.email.trim()) e.email = 'Enter your email address.'
  else if (f.email.trim() && !/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Enter an email address like name@example.com.'
  if (f.message.trim().length < 10) e.message = 'Write a short message (at least 10 characters).'
  return e
}
function Contact() {
  const [f, setF] = useState({ name: '', email: '', type: PROJECT_TYPES[0], message: '', _gotcha: '' })
  const [errs, setErrs] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error | whatsapp
  const summary = useRef(null)
  const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value }))
  const blur = (k) => () => setErrs((v) => ({ ...v, [k]: validate(f)[k] }))
  const text = () => [`Name: ${f.name}`, ...(f.email.trim() ? [`Email: ${f.email}`] : []), `Service: ${f.type}`, '', 'Message:', f.message].join('\n')
  const fail = (e) => { setErrs(e); requestAnimationFrame(() => summary.current?.focus()) }
  const submit = async (ev) => {
    ev.preventDefault()
    const e = validate(f)
    if (Object.keys(e).length) return fail(e)
    setErrs({})
    if (!ENDPOINT) return openWhatsApp()
    setStatus('sending')
    try {
      const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ name: f.name, email: f.email, type: f.type, message: f.message, _gotcha: f._gotcha }) })
      if (!r.ok) throw new Error(String(r.status))
      setStatus('sent'); setF({ name: '', email: '', type: PROJECT_TYPES[0], message: '', _gotcha: '' })
    } catch { setStatus('error') }
  }
  const openWhatsApp = () => { setStatus('whatsapp'); window.open(`${PROFILE.whatsappLink}?text=${encodeURIComponent(text())}`, '_blank', 'noopener') }
  const whatsapp = () => {
    const e = validate(f)
    if (Object.keys(e).length) return fail(e)
    openWhatsApp()
  }
  const links = [
    { Ic: GmailIcon, label: 'Email', value: PROFILE.email, href: `mailto:${PROFILE.email}`, color: BRAND.Email },
    { Ic: GithubIcon, label: 'GitHub', value: PROFILE.githubLabel, href: PROFILE.github, color: BRAND.GitHub },
    { Ic: LinkedInIcon, label: 'LinkedIn', value: PROFILE.linkedinLabel, href: PROFILE.linkedin, color: BRAND.LinkedIn },
    { Ic: WhatsAppIcon, label: 'WhatsApp', value: PROFILE.whatsapp, href: PROFILE.whatsappLink, color: BRAND.WhatsApp },
    { Ic: Phone, label: 'Phone', value: PROFILE.phone, href: `tel:${PROFILE.phone.replace(/\s/g, '')}` },
    { Ic: FiverrIcon, label: 'Fiverr', value: 'fiverr.com/afidevelopers', href: PROFILE.fiverr, color: BRAND.Fiverr },
  ]
  const errList = Object.entries(errs).filter(([, v]) => v)
  return (
    <Section id="contact" eyebrow="Contact" title="Let's work together." wide>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="text-lg text-zinc-400">Tell NOVIQO what you need. Email is the fastest way to reach the founder.</p>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {links.map(({ Ic, label, value, href, color }) => (
              <li key={label}>
                <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="group flex min-h-14 items-center gap-4 py-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/[0.06] text-accent transition group-hover:bg-white/10"><Ic size={18} aria-hidden="true" style={color ? { color } : undefined} /></span>
                  <span className="min-w-0 flex-1"><span className="block text-xs text-zinc-500">{label}</span><span className="block truncate text-white">{value}</span></span>
                  <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 text-zinc-600 transition group-hover:text-white" />
                  {href.startsWith('http') && <span className="sr-only">(opens in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <form onSubmit={submit} noValidate className="card space-y-5 p-6 sm:p-8" aria-labelledby="cf-title">
          <h3 id="cf-title" className="text-2xl font-semibold text-white">Send a message</h3>
          {errList.length > 0 && (
            <div ref={summary} tabIndex={-1} role="alert" aria-labelledby="cf-err-title" className="rounded-xl border border-red-400/60 bg-red-400/5 p-4 text-sm">
              <p id="cf-err-title" className="font-medium text-white">Please fix {errList.length === 1 ? 'this' : 'these'}:</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-red-200">{errList.map(([k, v]) => <li key={k}><a href={`#cf-${k}`} className="underline underline-offset-2">{v}</a></li>)}</ul>
            </div>
          )}
          <div><label htmlFor="cf-name" className="text-sm font-medium text-white">Name</label>
            <input id="cf-name" name="name" type="text" autoComplete="name" required aria-invalid={!!errs.name} aria-describedby={errs.name ? 'cf-name-e' : undefined} value={f.name} onChange={set('name')} onBlur={blur('name')} className={fieldCls(errs.name)} />
            {errs.name && <p id="cf-name-e" className="mt-1.5 text-sm text-red-300">{errs.name}</p>}</div>
          <div><label htmlFor="cf-email" className="text-sm font-medium text-white">Email{!ENDPOINT && <span className="font-normal text-zinc-500"> (optional)</span>}</label>
            <input id="cf-email" name="email" type="email" autoComplete="email" required={!!ENDPOINT} aria-invalid={!!errs.email} aria-describedby={errs.email ? 'cf-email-e' : undefined} value={f.email} onChange={set('email')} onBlur={blur('email')} className={fieldCls(errs.email)} />
            {errs.email && <p id="cf-email-e" className="mt-1.5 text-sm text-red-300">{errs.email}</p>}</div>
          <div><label htmlFor="cf-type" className="text-sm font-medium text-white">Service</label>
            <select id="cf-type" name="type" value={f.type} onChange={set('type')} className={fieldCls(false)}>{PROJECT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}</select></div>
          <div><label htmlFor="cf-message" className="text-sm font-medium text-white">Message</label>
            <textarea id="cf-message" name="message" rows={5} required aria-invalid={!!errs.message} aria-describedby={errs.message ? 'cf-message-e' : 'cf-message-h'} value={f.message} onChange={set('message')} onBlur={blur('message')} placeholder="What do you need, and by when?" className={fieldCls(errs.message)} />
            {errs.message ? <p id="cf-message-e" className="mt-1.5 text-sm text-red-300">{errs.message}</p> : <p id="cf-message-h" className="mt-1.5 text-xs text-zinc-500">A few sentences is plenty.</p>}</div>
          <div aria-hidden="true" className="absolute -left-[9999px]"><label>Leave this empty<input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" value={f._gotcha} onChange={set('_gotcha')} /></label></div>
          <div className="flex flex-wrap gap-3">
            {ENDPOINT ? (
              <>
                <button type="submit" disabled={status === 'sending'} className="btn btn-primary disabled:opacity-60"><Send size={16} aria-hidden="true" />{status === 'sending' ? 'Sending…' : 'Send message'}</button>
                <button type="button" onClick={whatsapp} className="btn btn-ghost">Send on WhatsApp</button>
              </>
            ) : (
              <button type="submit" className="btn btn-primary"><WhatsAppIcon size={16} aria-hidden="true" />Send on WhatsApp</button>
            )}
          </div>
          <p role="status" aria-live="polite" className={`text-sm ${status === 'sent' ? 'text-emerald-300' : status === 'error' ? 'text-red-300' : 'text-zinc-500'}`}>
            {status === 'sent' && 'Thanks, your message was sent. I will reply by email.'}
            {status === 'error' && `Something went wrong sending that. Please email ${PROFILE.email} directly.`}
            {status === 'whatsapp' && 'WhatsApp should open with your message filled in. If it does not, use the contact details on the left.'}
            {status === 'idle' && (ENDPOINT ? 'Your message goes straight to my inbox.' : 'This opens WhatsApp with your message filled in, so nothing is stored on this website.')}
          </p>
        </form>
      </div>
    </Section>
  )
}

/* ---------- footer ---------- */
function Footer() {
  const [show, setShow] = useState(false)
  useEffect(() => { const f = () => setShow(window.scrollY > 600); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f) }, [])
  const head = 'text-sm font-semibold text-white'
  return (
    <>
      <footer className="border-t border-line text-sm text-zinc-500">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <img src={COMPANY.logo} width="986" height="247" loading="lazy" decoding="async" alt={COMPANY.name} className="h-auto w-48" />
            <p className="mt-4 text-zinc-400">{COMPANY.tagline}</p>
            <p className="mt-2 leading-relaxed">Founded by {PROFILE.name} · {PROFILE.location}</p>
            <ul className="mt-4 flex gap-4"><li><a href={PROFILE.linkedin} {...NEW_TAB} className="hover:text-white">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a></li><li><a href={PROFILE.github} {...NEW_TAB} className="hover:text-white">GitHub<span className="sr-only"> (opens in a new tab)</span></a></li><li><a href={PROFILE.fiverr} {...NEW_TAB} className="hover:text-white">Fiverr<span className="sr-only"> (opens in a new tab)</span></a></li></ul>
          </div>
          <nav aria-label="Sections">
            <h2 className={head}>Explore</h2>
            <ul className="mt-4 space-y-2">{NAV_LINKS.map((l) => <li key={l.href}><a href={l.href} className="hover:text-white">{l.label}</a></li>)}</ul>
          </nav>
          <nav aria-label="More pages">
            <h2 className={head}>More</h2>
            <ul className="mt-4 space-y-2">
              <li><a href="/portfolio" className="hover:text-white">Portfolio &amp; case studies</a></li>
              <li><a href="/blog" className="hover:text-white">Blog</a></li>
              <li><a href="/about" className="hover:text-white">About</a></li>
              <li><a href="/contact" className="hover:text-white">Contact</a></li>
            </ul>
          </nav>
          <nav aria-label="Web and automation services">
            <h2 className={head}>Web &amp; automation services</h2>
            <ul className="mt-4 space-y-2">
              <li><a href="/services" className="hover:text-white">All services</a></li>
              {SITE.globalPages.slice(0, 4).map((s) => <li key={s.slug}><a href={`/${s.slug}`} className="hover:text-white">{s.label}</a></li>)}
            </ul>
          </nav>
        </div>
        <p className="border-t border-line py-6 text-center">© {new Date().getFullYear()} {COMPANY.name} · Founded by {PROFILE.name} · {PROFILE.location}</p>
      </footer>
      <AnimatePresence>
        {show && (
          <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="fixed bottom-6 right-6 z-40 grid size-11 place-items-center rounded-full border border-line bg-panel text-white hover:border-accent/50">
            <ArrowUp size={18} aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only z-[70] rounded-full bg-accent px-4 py-2 font-medium text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none"><Hero /><Services /><Projects /><Skills /><About /><Founder /><Contact /></main>
      <Footer />
    </MotionConfig>
  )
}
