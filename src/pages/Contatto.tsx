import { useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { MapPin, Phone, MessageCircle, Clock, ArrowRight } from 'lucide-react';

/* ── animation helpers ── */
const entranceEase = [0.16, 1, 0.3, 1] as [number, number, number, number];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: entranceEase },
  }),
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5 } },
};

const slideRight = {
  hidden: { opacity: 0, x: -50 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, delay, ease: entranceEase },
  }),
};

const slideLeft = {
  hidden: { opacity: 0, x: 50 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, delay, ease: entranceEase },
  }),
};

/* ── contact data ── */
const contactInfo = [
  {
    icon: MapPin,
    iconBg: '#eef2ff',
    iconColor: '#1a56db',
    title: 'Indirizzo',
    lines: ['Viale Matteotti, 476', '20099 Sesto S. Giovanni MI'],
    href: undefined,
  },
  {
    icon: Phone,
    iconBg: '#eef2ff',
    iconColor: '#1a56db',
    title: 'Telefono',
    lines: ['02-2484025'],
    href: 'tel:022484025',
  },
  {
    icon: MessageCircle,
    iconBg: '#f0fdf4',
    iconColor: '#25D366',
    title: 'WhatsApp',
    lines: ['320 4004783'],
    href: 'https://wa.me/393204004783',
  },
];

export default function Contatto() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    oggetto: '',
    messaggio: '',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Form submission placeholder – no backend connected
  };

  return (
    <>
      {/* ═══════ Section 1: Page Header ═══════ */}
      <section className="bg-navy">
        <div className="section-container pt-24 sm:pt-28 pb-14 sm:pb-16">
          {/* Breadcrumb */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            className="mb-4"
          >
            <span className="text-sm text-white/60">
              <Link to="/" className="text-white hover:underline transition-all duration-300">
                Home
              </Link>
              {' / '}
              <span>Contatto</span>
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.1}
            className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight"
            style={{ letterSpacing: '-0.02em' }}
          >
            Contattaci
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.2}
            className="mt-3 text-lg text-white/80"
          >
            Siamo a tua disposizione per qualsiasi informazione
          </motion.p>
        </div>
      </section>

      {/* ═══════ Section 2: Contact Content ═══════ */}
      <section className="bg-white py-16 sm:py-20">
        <div className="section-container">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-[5%]">

            {/* ── Left Column: Info ── */}
            <motion.div
              className="lg:w-[40%]"
              variants={slideRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              custom={0}
            >
              <h2 className="text-3xl font-bold text-navy mb-8">
                I nostri contatti
              </h2>

              {/* Contact Cards */}
              <div className="flex flex-col gap-4">
                {contactInfo.map((item, i) => (
                  <motion.div
                    key={item.title}
                    variants={slideRight}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    custom={i * 0.1}
                    className="bg-white rounded-2xl border border-[#e5e7eb] p-6 transition-all duration-300 hover:border-blue hover:-translate-y-[3px]"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: item.iconBg }}
                      >
                        <item.icon size={24} style={{ color: item.iconColor }} />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-navy mb-1">
                          {item.title}
                        </h3>
                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.href.startsWith('http') ? '_blank' : undefined}
                            rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="text-lg font-semibold text-navy hover:text-blue transition-colors duration-300"
                          >
                            {item.lines[0]}
                          </a>
                        ) : (
                          item.lines.map((line) => (
                            <p key={line} className="text-[15px] text-[#1a1a1a]">
                              {line}
                            </p>
                          ))
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Quick Hours */}
              <div className="mt-8">
                <h3 className="text-xl font-semibold text-navy mb-4">
                  Orari di apertura
                </h3>
                <div className="space-y-1.5 text-[15px]">
                  <p className="text-[#1a1a1a]">Lun-Gio: 9:00-12:00 / 14:30-18:00</p>
                  <p className="text-[#1a1a1a]">Ven: 9:00-12:00 / 14:30-18:00</p>
                  <p className="text-[#6b7280]">Sab-Dom: Chiuso</p>
                </div>
                <Link
                  to="/orari"
                  className="inline-flex items-center gap-1.5 mt-4 text-sm font-semibold text-blue hover:underline transition-all duration-300"
                >
                  Vedi orari completi
                  <ArrowRight size={16} />
                </Link>
              </div>

              {/* Google Maps Embed */}
              <motion.div
                className="mt-8 rounded-2xl overflow-hidden border border-[#e5e7eb]"
                variants={slideRight}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                custom={0.3}
              >
                <iframe
                  title="Autoscuola Rondinella - Mappa"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2795.0!2d9.2333!3d45.5333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4786c7c5b5b5b5b5%3A0x5b5b5b5b5b5b5b5b!2sViale%20Matteotti%2C%20476%2C%2020099%20Sesto%20San%20Giovanni%20MI!5e0!3m2!1sit!2sit!4v1700000000000!5m2!1sit!2sit"
                  width="100%"
                  height="260"
                  style={{ border: 0, filter: 'grayscale(0.15)' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </motion.div>
            </motion.div>

            {/* ── Right Column: Form ── */}
            <motion.div
              className="lg:w-[55%]"
              variants={slideLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              custom={0.15}
            >
              <div className="bg-white rounded-2xl border border-[#e5e7eb] p-8 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
                <h2 className="text-2xl sm:text-[28px] font-bold text-navy mb-2">
                  Scrivici
                </h2>
                <p className="text-[15px] text-[#6b7280] mb-8">
                  Compila il modulo e ti risponderemo al più presto
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  {/* Nome */}
                  <motion.div
                    variants={slideLeft}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    custom={0.2}
                  >
                    <label htmlFor="nome" className="block text-sm font-medium text-navy mb-1.5">
                      Il tuo nome <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="nome"
                      type="text"
                      required
                      placeholder="Mario Rossi"
                      value={formData.nome}
                      onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                      className="w-full bg-white border border-[#e5e7eb] rounded-lg px-4 py-3.5 text-base text-[#1a1a1a] placeholder:text-[#6b7280]/60 focus:border-blue focus:shadow-[0_0_0_3px_rgba(26,86,219,0.1)] focus:outline-none transition-all duration-200"
                    />
                  </motion.div>

                  {/* Email */}
                  <motion.div
                    variants={slideLeft}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    custom={0.28}
                  >
                    <label htmlFor="email" className="block text-sm font-medium text-navy mb-1.5">
                      La tua email <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="mario@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white border border-[#e5e7eb] rounded-lg px-4 py-3.5 text-base text-[#1a1a1a] placeholder:text-[#6b7280]/60 focus:border-blue focus:shadow-[0_0_0_3px_rgba(26,86,219,0.1)] focus:outline-none transition-all duration-200"
                    />
                  </motion.div>

                  {/* Oggetto */}
                  <motion.div
                    variants={slideLeft}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    custom={0.36}
                  >
                    <label htmlFor="oggetto" className="block text-sm font-medium text-navy mb-1.5">
                      Oggetto <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="oggetto"
                      type="text"
                      required
                      placeholder="Informazioni corso"
                      value={formData.oggetto}
                      onChange={(e) => setFormData({ ...formData, oggetto: e.target.value })}
                      className="w-full bg-white border border-[#e5e7eb] rounded-lg px-4 py-3.5 text-base text-[#1a1a1a] placeholder:text-[#6b7280]/60 focus:border-blue focus:shadow-[0_0_0_3px_rgba(26,86,219,0.1)] focus:outline-none transition-all duration-200"
                    />
                  </motion.div>

                  {/* Messaggio */}
                  <motion.div
                    variants={slideLeft}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    custom={0.44}
                  >
                    <label htmlFor="messaggio" className="block text-sm font-medium text-navy mb-1.5">
                      Il tuo messaggio (facoltativo)
                    </label>
                    <textarea
                      id="messaggio"
                      rows={5}
                      placeholder="Scrivi qui il tuo messaggio..."
                      value={formData.messaggio}
                      onChange={(e) => setFormData({ ...formData, messaggio: e.target.value })}
                      className="w-full bg-white border border-[#e5e7eb] rounded-lg px-4 py-3.5 text-base text-[#1a1a1a] placeholder:text-[#6b7280]/60 focus:border-blue focus:shadow-[0_0_0_3px_rgba(26,86,219,0.1)] focus:outline-none transition-all duration-200 resize-y"
                    />
                  </motion.div>

                  {/* Submit */}
                  <motion.div
                    variants={slideLeft}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    custom={0.52}
                  >
                    <button type="submit" className="btn-primary w-full mt-2">
                      INVIA
                    </button>
                    <p className="mt-3 text-xs text-[#6b7280]">
                      * Campi obbligatori
                    </p>
                  </motion.div>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
