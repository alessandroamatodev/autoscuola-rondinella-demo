import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { MapPin, Phone, MessageCircle, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

/* ------------------------------------------------------------------ */
/*  IconBadge helper                                                   */
/* ------------------------------------------------------------------ */
function IconBadge({
  src,
  bgClass,
  positionClass,
}: {
  src: string;
  bgClass: string;
  positionClass: string;
}) {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{
        duration: 0.5,
        ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number],
      }}
      className={`absolute w-14 h-14 rounded-full flex items-center justify-center ${bgClass} ${positionClass}`}
      style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.15)' }}
    >
      <img src={src} alt="" className="w-6 h-6 brightness-0 invert" />
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Scroll-reveal wrapper                                              */
/* ------------------------------------------------------------------ */
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('reveal-visible');
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}

function RevealDiv({
  children,
  className = '',
  animation = 'fade-up',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  animation?: string;
  delay?: number;
}) {
  const ref = useScrollReveal();

  const animationClass =
    animation === 'fade-up'
      ? 'reveal-fade-up'
      : animation === 'slide-left'
      ? 'reveal-slide-left'
      : animation === 'slide-right'
      ? 'reveal-slide-right'
      : 'reveal-fade-up';

  return (
    <div
      ref={ref}
      className={`${animationClass} ${className}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Section 1 — Hero                                                  */
/* ------------------------------------------------------------------ */
function HeroSection() {
  return (
    <section
      className="w-full"
      style={{
        background: 'linear-gradient(135deg, #f5f5f0 0%, #e8e8e0 100%)',
      }}
    >
      <div className="section-container min-h-[85vh] flex flex-col lg:flex-row items-center gap-12 py-16 lg:py-0 lg:pt-[120px] lg:pb-20">
        {/* Left column — Text */}
        <div className="flex-1 lg:flex-[55] max-w-xl">
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.8,
              ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
            }}
            className="text-4xl sm:text-[52px] font-extrabold leading-[1.1] tracking-[-0.02em] text-navy"
          >
            Educazione stradale
            <br />
            e <span className="text-blue">pratiche</span> patente
          </motion.h1>

          <motion.p
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.7,
              delay: 0.2,
              ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
            }}
            className="mt-4 text-lg text-[#1a1a1a] leading-relaxed"
          >
            Autoscuola Rondinella — Educazione Stradale e Servizi al Conducente
          </motion.p>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.6,
              delay: 0.3,
              ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
            }}
            className="mt-3 flex items-center gap-2 text-base font-medium text-[#6b7280]"
          >
            <MapPin size={16} className="flex-shrink-0" />
            Viale Matteotti, 476 — Sesto S. Giovanni MI
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.6,
              delay: 0.4,
              ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
            }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Link to="/contatto" className="btn-primary">
              CONTATTACI
            </Link>
            <a href="#servizi" className="btn-secondary">
              I NOSTRI SERVIZI
            </a>
          </motion.div>
        </div>

        {/* Right column — Image + badges */}
        <motion.div
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{
            duration: 1,
            delay: 0.3,
            ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
          }}
          className="flex-1 lg:flex-[45] relative w-full max-w-lg lg:max-w-none"
        >
          <div className="relative">
            <img
              src="/hero-segnali.jpg"
              alt="Cartelloni didattici segnali stradali"
              className="w-full h-auto rounded-[20px] object-cover"
              style={{ boxShadow: '0 20px 60px rgba(0, 0, 0, 0.12)' }}
            />
            {/* Icon badges */}
            <IconBadge
              src="/icon-auto.svg"
              bgClass="bg-navy"
              positionClass="-top-5 -left-5 hidden sm:flex"
            />
            <IconBadge
              src="/icon-moto.svg"
              bgClass="bg-blue"
              positionClass="-bottom-5 -left-5 hidden sm:flex"
            />
            <IconBadge
              src="/icon-camion.svg"
              bgClass="bg-navy"
              positionClass="-top-5 -right-5 hidden sm:flex"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Section 2 — Servizi                                                */
/* ------------------------------------------------------------------ */
const services = [
  {
    icon: '/icon-patente.svg',
    iconBg: 'bg-navy',
    title: 'Rinnovo Patente',
    description:
      'Rinnova la tua patente in modo semplice e veloce. Visita medica presso la nostra sede.',
    link: '/rinnovo-patente',
    linkText: 'Scopri di più',
  },
  {
    icon: '/icon-auto.svg',
    iconBg: 'bg-blue',
    title: 'Corsi di Guida',
    description:
      'Educazione stradale completa per tutte le categorie di patente. Istruttori esperti al tuo fianco.',
    link: '/contatto',
    linkText: 'Contattaci',
  },
  {
    icon: '/icon-camion.svg',
    iconBg: 'bg-navy',
    title: 'Pratiche e Documenti',
    description:
      'Assistenza completa per tutte le pratiche relative alla patente e alla documentazione del conducente.',
    link: '/contatto',
    linkText: 'Contattaci',
  },
];

function ServiziSection() {
  return (
    <section id="servizi" className="bg-white py-20">
      <div className="section-container">
        <RevealDiv animation="fade-up">
          <h2 className="text-[38px] font-bold text-navy text-center mb-12">
            I nostri servizi
          </h2>
        </RevealDiv>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <RevealDiv
              key={s.title}
              animation="fade-up"
              delay={i * 0.15}
            >
              <div className="card-service">
                {/* Icon badge */}
                <div
                  className={`w-14 h-14 rounded-full ${s.iconBg} flex items-center justify-center mb-5`}
                >
                  <img
                    src={s.icon}
                    alt=""
                    className="w-6 h-6 brightness-0 invert"
                  />
                </div>

                <h3 className="text-[22px] font-semibold text-navy mb-3">
                  {s.title}
                </h3>
                <p className="text-[15px] text-[#1a1a1a] leading-relaxed mb-4">
                  {s.description}
                </p>
                <Link
                  to={s.link}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-blue hover:underline transition-all duration-300"
                >
                  {s.linkText}
                  <ChevronRight size={16} />
                </Link>
              </div>
            </RevealDiv>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Section 3 — Contatto & Orari                                       */
/* ------------------------------------------------------------------ */
const orariData = [
  { giorno: 'Lunedi', orari: '9:00-10:15 / 14:30-17:15 / 18:45-19:00' },
  { giorno: 'Martedi', orari: '9:00-12:00 / 14:30-17:15 / 18:45-19:00' },
  { giorno: 'Mercoledi', orari: '9:00-12:00 / 14:30-18:00' },
  { giorno: 'Giovedi', orari: '9:00-10:15 / 14:30-17:15 / 18:45-19:00' },
  { giorno: 'Venerdi', orari: '9:00-12:00 / 14:30-18:00' },
  { giorno: 'Sabato', orari: 'Chiuso' },
  { giorno: 'Domenica', orari: 'Chiuso' },
];

function ContattoOrariSection() {
  return (
    <section className="bg-cream py-20">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left column — Contatti */}
          <RevealDiv animation="slide-right">
            <h2 className="text-[32px] font-bold text-navy mb-6">
              Dove trovarci
            </h2>

            <div className="space-y-4">
              {/* Indirizzo */}
              <div className="flex items-start gap-3">
                <MapPin size={20} className="text-blue mt-0.5 flex-shrink-0" />
                <div className="text-base text-[#1a1a1a]">
                  Viale Matteotti, 476
                  <br />
                  20099 Sesto S. Giovanni MI
                </div>
              </div>

              {/* Telefono */}
              <a
                href="tel:022484025"
                className="flex items-center gap-3 text-base font-semibold text-navy hover:text-blue transition-colors duration-300"
              >
                <Phone size={20} className="text-blue flex-shrink-0" />
                02-2484025
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/393204004783"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-base font-semibold text-navy hover:text-whatsapp transition-colors duration-300"
              >
                <MessageCircle
                  size={20}
                  className="text-whatsapp flex-shrink-0"
                />
                320 4004783
              </a>
            </div>

            <div className="mt-6">
              <Link to="/contatto" className="btn-primary">
                SCRIVICI
              </Link>
            </div>
          </RevealDiv>

          {/* Right column — Orari */}
          <RevealDiv animation="slide-left">
            <h2 className="text-[32px] font-bold text-navy mb-6">
              Orari di apertura
            </h2>

            <div className="bg-white rounded-xl overflow-hidden">
              {/* Header */}
              <div className="grid grid-cols-2 bg-navy text-white">
                <div className="px-5 py-3.5 text-sm font-semibold">Giorno</div>
                <div className="px-5 py-3.5 text-sm font-semibold">Orari</div>
              </div>
              {/* Rows */}
              {orariData.map((row, idx) => (
                <div
                  key={row.giorno}
                  className={`grid grid-cols-2 text-[15px] ${
                    idx < orariData.length - 1 ? 'border-b border-[#e5e7eb]' : ''
                  }`}
                >
                  <div className="px-5 py-3.5 text-[#1a1a1a]">{row.giorno}</div>
                  <div
                    className={`px-5 py-3.5 ${
                      row.orari === 'Chiuso' ? 'text-[#6b7280]' : 'text-[#1a1a1a]'
                    }`}
                  >
                    {row.orari}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4">
              <Link
                to="/orari"
                className="inline-flex items-center gap-1 text-sm font-semibold text-blue hover:underline transition-all duration-300"
              >
                Vedi orari completi
                <ChevronRight size={16} />
              </Link>
            </div>
          </RevealDiv>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Home Page — assemble all sections                                  */
/* ------------------------------------------------------------------ */
export default function Home() {
  return (
    <>
      <HeroSection />
      <ServiziSection />
      <ContattoOrariSection />
    </>
  );
}
