import { useState, useEffect, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import {
  Phone, WhatsappLogo, MapPin, Clock, Star, List, X, ArrowRight,
  CaretDown, InstagramLogo, FacebookLogo, Syringe, Sparkle,
  ShieldCheck, Certificate, Heart, CheckCircle, UserCircle,
  Hospital, Stethoscope, Eye, PersonSimple
} from '@phosphor-icons/react'
import './App.css'

const WA = 'https://wa.me/554832224202?text=Olá!%20Gostaria%20de%20agendar%20uma%20consulta%20na%20Clínica%20Mendes.'
const TEL = 'tel:+554832224202'

function useOnView() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return [ref, inView]
}

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } } }
const stagger = { visible: { transition: { staggerChildren: 0.1 } } }

/* ==================== NAVBAR ==================== */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => { const h = () => setScrolled(window.scrollY > 40); window.addEventListener('scroll', h); return () => window.removeEventListener('scroll', h) }, [])

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <a href="#inicio" className="nav__logo"><img src="./images/logo.png" alt="Clínica Mendes" /></a>
        <div className={`nav__links ${open ? 'nav__links--open' : ''}`}>
          <a href="#inicio" onClick={() => setOpen(false)}>Início</a>
          <a href="#especialista" onClick={() => setOpen(false)}>Dr. Paulo Mendes</a>
          <a href="#procedimentos" onClick={() => setOpen(false)}>Procedimentos</a>
          <a href="#diferenciais" onClick={() => setOpen(false)}>Diferenciais</a>
          <a href="#contato" onClick={() => setOpen(false)}>Contato</a>
          <a href={WA} target="_blank" rel="noopener noreferrer" className="nav__cta"><WhatsappLogo size={16} weight="duotone" /> Agendar</a>
        </div>
        <button className="nav__toggle" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X size={26} weight="duotone" /> : <List size={26} weight="duotone" />}
        </button>
      </div>
    </nav>
  )
}

/* ==================== HERO ==================== */
function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero__bg"><img src="./images/hero-bg.jpg" alt="" /><div className="hero__overlay" /></div>
      <div className="container hero__content">
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          <motion.span variants={fadeUp} className="section-label" style={{ color: 'var(--gold-light)' }}>Há mais de 35 anos em Florianópolis</motion.span>
          <motion.h1 variants={fadeUp} className="hero__title">Resultados Naturais com<br/><span className="hero__accent">Segurança e Experiência</span></motion.h1>
          <motion.p variants={fadeUp} className="hero__sub">Cirurgia plástica e procedimentos estéticos minimamente invasivos. Dr. Paulo Mendes — um dos cirurgiões mais experientes de Santa Catarina.</motion.p>
          <motion.div variants={fadeUp} className="hero__actions">
            <a href={WA} target="_blank" rel="noopener noreferrer" className="btn btn--gold"><WhatsappLogo size={20} weight="duotone" /> Agendar Consulta</a>
            <a href="#procedimentos" className="btn btn--outline-light">Ver Procedimentos <ArrowRight size={16} weight="duotone" /></a>
          </motion.div>
          <motion.div variants={fadeUp} className="hero__badges">
            <div className="hero__badge"><Star size={16} weight="fill" /> 4.7 Google</div>
            <div className="hero__badge"><Certificate size={16} weight="duotone" /> CRM/SC</div>
            <div className="hero__badge"><Hospital size={16} weight="duotone" /> 35+ anos</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

/* ==================== DOCTOR ==================== */
function Doctor() {
  const [ref, inView] = useOnView()
  return (
    <section id="especialista" className="doctor section-padding">
      <div className="container">
        <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={stagger} className="doctor__grid">
          <motion.div variants={fadeUp} className="doctor__img"><img src="./images/dr-paulo-mendes.jpg" alt="Dr. Paulo Mendes" /></motion.div>
          <div className="doctor__text">
            <motion.span variants={fadeUp} className="section-label">Cirurgião Plástico</motion.span>
            <motion.h2 variants={fadeUp} className="section-title">Dr. Paulo<br/><span className="accent">Mendes</span></motion.h2>
            <motion.p variants={fadeUp}>Um dos cirurgiões com maior casuística e experiência em Santa Catarina. Mais de 30 anos de formação profissional baseada em profissionalismo, credibilidade e busca constante por técnicas inovadoras e consagradas.</motion.p>
            <motion.div variants={fadeUp} className="doctor__quals">
              <div className="doctor__qual"><CheckCircle size={18} weight="duotone" style={{ color: 'var(--gold)' }} /><span>Residência em Cirurgia Geral — UFSC</span></div>
              <div className="doctor__qual"><CheckCircle size={18} weight="duotone" style={{ color: 'var(--gold)' }} /><span>Residência em Cirurgia Plástica — Hospital Brigadeiro/SP</span></div>
              <div className="doctor__qual"><CheckCircle size={18} weight="duotone" style={{ color: 'var(--gold)' }} /><span>Membro da Sociedade Brasileira de Cirurgia Plástica</span></div>
              <div className="doctor__qual"><CheckCircle size={18} weight="duotone" style={{ color: 'var(--gold)' }} /><span>35+ anos de experiência em cirurgia plástica</span></div>
            </motion.div>
            <motion.div variants={fadeUp}><a href={WA} target="_blank" rel="noopener noreferrer" className="btn btn--gold"><WhatsappLogo size={18} weight="duotone" /> Agendar com Dr. Paulo</a></motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* ==================== TEAM ==================== */
function TeamNote() {
  const [ref, inView] = useOnView()
  return (
    <section className="team-note section-padding">
      <div className="container">
        <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={stagger} style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
          <motion.span variants={fadeUp} className="section-label" style={{ justifyContent: 'center' }}>Equipe Médica</motion.span>
          <motion.h2 variants={fadeUp} className="section-title">Equipe<br/><span className="accent">Multidisciplinar</span></motion.h2>
          <motion.p variants={fadeUp}>A Clínica Mendes conta também com a Dra. Aimeé Recchia, especialista em cirurgia plástica e procedimentos estéticos, ampliando o leque de atendimento e garantindo atenção personalizada a cada paciente.</motion.p>
        </motion.div>
      </div>
    </section>
  )
}

/* ==================== PROCEDURES ==================== */
const procedures = [
  { icon: PersonSimple, title: 'Lipoaspiração', desc: 'Remoção de gordura localizada com técnica refinada para contorno corporal harmonioso.' },
  { icon: Heart, title: 'Mamoplastia', desc: 'Aumento, redução ou lifting mamário para resultados naturais e proporcionais.' },
  { icon: Eye, title: 'Blefaroplastia', desc: 'Rejuvenescimento do olhar com remoção do excesso de pele e bolsas palpebrais.' },
  { icon: Sparkle, title: 'Ritidoplastia', desc: 'Lifting facial para devolver firmeza e jovialidade ao rosto com técnica avançada.' },
  { icon: Syringe, title: 'BodyTite', desc: 'Tecnologia minimamente invasiva de radiofrequência para retração da pele e modelagem corporal.' },
  { icon: Stethoscope, title: 'Abdominoplastia', desc: 'Remoção de excesso de pele e gordura abdominal com reconstrução da parede muscular.' },
  { icon: ShieldCheck, title: 'Morpheus', desc: 'Radiofrequência microagulhada para rejuvenescimento facial e corporal sem cortes.' },
  { icon: Certificate, title: 'Rinoplastia', desc: 'Remodelação nasal funcional e estética para harmonia facial completa.' },
]

function Procedures() {
  const [ref, inView] = useOnView()
  return (
    <section id="procedimentos" className="procs section-padding">
      <div className="container">
        <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={stagger} className="procs__header">
          <motion.span variants={fadeUp} className="section-label">Procedimentos</motion.span>
          <motion.h2 variants={fadeUp} className="section-title">Cirurgia Plástica e<br/><span className="accent">Procedimentos Estéticos</span></motion.h2>
          <motion.p variants={fadeUp} style={{ maxWidth: '520px', margin: '0 auto' }}>Resultados expressivos com procedimentos minimamente invasivos, sem internação e com recuperação rápida.</motion.p>
        </motion.div>
        <motion.div initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={stagger} className="procs__grid">
          {procedures.map((p, i) => (
            <motion.div key={i} variants={fadeUp} className="proc-card">
              <div className="proc-card__icon"><p.icon size={26} weight="duotone" /></div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </motion.div>
          ))}
        </motion.div>
        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <a href={WA} target="_blank" rel="noopener noreferrer" className="btn btn--gold"><WhatsappLogo size={18} weight="duotone" /> Consultar Procedimento</a>
        </div>
      </div>
    </section>
  )
}

/* ==================== DIFFERENTIALS ==================== */
const diffs = [
  { num: '01', title: 'Experiência', desc: 'Mais de 35 anos dedicados exclusivamente à cirurgia plástica.' },
  { num: '02', title: 'Localização', desc: 'Arquitetura sofisticada, a poucos andares do maior hospital de cirurgia plástica de SC.' },
  { num: '03', title: 'Tecnologia', desc: 'BodyTite e Morpheus para procedimentos minimamente invasivos com resultados superiores.' },
  { num: '04', title: 'Resultados Naturais', desc: 'Filosofia baseada em realçar a beleza natural, não transformar.' },
]

function Differentials() {
  const [ref, inView] = useOnView()
  return (
    <section id="diferenciais" className="diffs section-padding">
      <div className="container">
        <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={stagger}>
          <motion.span variants={fadeUp} className="section-label">Diferenciais</motion.span>
          <motion.h2 variants={fadeUp} className="section-title">Por Que a<br/><span className="accent">Clínica Mendes</span></motion.h2>
        </motion.div>
        <motion.div initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={stagger} className="diffs__grid">
          {diffs.map((d, i) => (
            <motion.div key={i} variants={fadeUp} className="diff-card">
              <span className="diff-card__num">{d.num}</span>
              <h3>{d.title}</h3>
              <p>{d.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ==================== TESTIMONIALS ==================== */
const reviews = [
  { text: 'Dr. Paulo é um profissional excepcional. Fiz minha rinoplastia com ele e o resultado superou todas as expectativas. Muito natural.', author: 'Maria C.', stars: 5 },
  { text: 'Experiência incrível na Clínica Mendes. Toda a equipe é muito atenciosa e profissional. Recomendo sem hesitar.', author: 'Ana L.', stars: 5 },
  { text: 'Fiz BodyTite e estou impressionada com o resultado. Procedimento tranquilo, recuperação rápida e pele muito mais firme.', author: 'Gabriela S.', stars: 5 },
]

function Testimonials() {
  const [ref, inView] = useOnView()
  const [cur, setCur] = useState(0)
  useEffect(() => { const t = setInterval(() => setCur(c => (c+1) % reviews.length), 5000); return () => clearInterval(t) }, [])

  return (
    <section className="testi section-padding">
      <div className="container">
        <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={stagger} style={{ textAlign: 'center' }}>
          <motion.span variants={fadeUp} className="section-label" style={{ justifyContent: 'center' }}>Depoimentos</motion.span>
          <motion.h2 variants={fadeUp} className="section-title">Pacientes <span className="accent">Satisfeitos</span></motion.h2>
        </motion.div>
        <motion.div initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={fadeUp} className="testi__card">
          <div className="testi__stars">{[...Array(5)].map((_,i) => <Star key={i} size={18} weight="fill" />)}</div>
          <AnimatePresence mode="wait">
            <motion.div key={cur} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <p className="testi__text">"{reviews[cur].text}"</p>
              <strong>{reviews[cur].author}</strong>
            </motion.div>
          </AnimatePresence>
          <div className="testi__dots">{reviews.map((_,i) => <button key={i} className={`testi__dot ${i===cur?'active':''}`} onClick={() => setCur(i)} aria-label={`Depoimento ${i+1}`} />)}</div>
        </motion.div>
      </div>
    </section>
  )
}

/* ==================== CTA ==================== */
function CTA() {
  const [ref, inView] = useOnView()
  return (
    <section className="cta">
      <div className="container">
        <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={stagger} className="cta__inner">
          <motion.h2 variants={fadeUp}>Agende Sua Avaliação<br/><span style={{ color: 'var(--gold-light)' }}>Personalizada</span></motion.h2>
          <motion.p variants={fadeUp}>Descubra os melhores procedimentos para realçar sua beleza natural com segurança e experiência.</motion.p>
          <motion.div variants={fadeUp} className="cta__btns">
            <a href={WA} target="_blank" rel="noopener noreferrer" className="btn btn--gold btn--lg"><WhatsappLogo size={22} weight="duotone" /> Agendar Avaliação</a>
            <a href={TEL} className="btn btn--outline-light btn--lg"><Phone size={22} weight="duotone" /> (48) 3222-4202</a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

/* ==================== CONTACT ==================== */
function Contact() {
  const [ref, inView] = useOnView()
  return (
    <section id="contato" className="contact section-padding">
      <div className="container">
        <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={stagger} className="contact__grid">
          <div>
            <motion.span variants={fadeUp} className="section-label">Contato</motion.span>
            <motion.h2 variants={fadeUp} className="section-title">Visite a<br/><span className="accent">Clínica Mendes</span></motion.h2>
            <motion.div variants={fadeUp} className="contact__items">
              <div className="contact__item"><WhatsappLogo size={22} weight="duotone" style={{ color: 'var(--gold)' }} /><div><strong>WhatsApp</strong><a href={WA} target="_blank" rel="noopener noreferrer">(48) 3222-4202</a></div></div>
              <div className="contact__item"><Phone size={22} weight="duotone" style={{ color: 'var(--gold)' }} /><div><strong>Telefone</strong><a href="tel:+554832221314">(48) 3222-1314</a></div></div>
              <div className="contact__item"><MapPin size={22} weight="duotone" style={{ color: 'var(--gold)' }} /><div><strong>Endereço</strong><span>R. Dom Joaquim, 885 — Sala 501<br/>Centro, Florianópolis/SC — 88015-310</span></div></div>
              <div className="contact__item"><Clock size={22} weight="duotone" style={{ color: 'var(--gold)' }} /><div><strong>Horário</strong><span>Seg a Sex — 9h às 18h</span></div></div>
              <div className="contact__item"><FacebookLogo size={22} weight="duotone" style={{ color: 'var(--gold)' }} /><div><strong>Facebook</strong><a href="https://facebook.com/Pmendesplastica" target="_blank" rel="noopener noreferrer">Pmendesplastica</a></div></div>
            </motion.div>
          </div>
          <motion.div variants={fadeUp} className="contact__map">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3535.9!2d-48.5502!3d-27.5945!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sCl%C3%ADnica+Mendes!5e0!3m2!1spt-BR!2sbr" width="100%" height="100%" style={{ border: 0, borderRadius: 'var(--radius-lg)', minHeight: '400px' }} allowFullScreen loading="lazy" title="Localização Clínica Mendes" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

/* ==================== FOOTER ==================== */
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand"><img src="./images/logo.png" alt="Clínica Mendes" className="footer__logo" /><p>Cirurgia Plástica e Estética em Florianópolis. Mais de 35 anos de experiência e confiança.</p></div>
        <div className="footer__col"><h4>Procedimentos</h4><a href="#procedimentos">Lipoaspiração</a><a href="#procedimentos">Mamoplastia</a><a href="#procedimentos">Rinoplastia</a><a href="#procedimentos">BodyTite</a></div>
        <div className="footer__col"><h4>Contato</h4><a href={WA} target="_blank" rel="noopener noreferrer"><WhatsappLogo size={14} weight="duotone" /> WhatsApp</a><a href={TEL}><Phone size={14} weight="duotone" /> (48) 3222-4202</a><a href="https://facebook.com/Pmendesplastica" target="_blank" rel="noopener noreferrer"><FacebookLogo size={14} weight="duotone" /> Facebook</a></div>
      </div>
      <div className="container footer__bottom"><p>&copy; 2026 Clínica Mendes — Cirurgia Plástica. Todos os direitos reservados.</p><p>CRM/SC — R. Dom Joaquim, 885, Sala 501 — Centro, Florianópolis/SC</p></div>
    </footer>
  )
}

function FloatingWA() { return <a href={WA} target="_blank" rel="noopener noreferrer" className="float-wa" aria-label="WhatsApp"><WhatsappLogo size={30} weight="fill" /></a> }

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <section><Doctor /></section>
      <section><TeamNote /></section>
      <section><Procedures /></section>
      <section><Differentials /></section>
      <section><Testimonials /></section>
      <section><CTA /></section>
      <section><Contact /></section>
      <Footer />
      <FloatingWA />
    </>
  )
}

export default App
