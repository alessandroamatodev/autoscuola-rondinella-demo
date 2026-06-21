import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { CheckCircle, Clock, MapPin, Phone, MessageCircle } from 'lucide-react';

const entranceEase = [0.16, 1, 0.3, 1] as [number, number, number, number];

export default function RinnovoPatente() {
  return (
    <>
      {/* Section 1: Page Header */}
      <section className="relative bg-navy overflow-hidden">
        {/* Subtle pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <div className="section-container relative pt-16 pb-[60px]">
          {/* Breadcrumb */}
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-4"
            aria-label="Breadcrumb"
          >
            <ol className="flex items-center gap-2 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-white hover:underline transition-all duration-300"
                >
                  Home
                </Link>
              </li>
              <li className="text-white/60">/</li>
              <li className="text-white/60">Rinnovo Patente</li>
            </ol>
          </motion.nav>

          {/* Page Title */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: entranceEase }}
            className="text-white text-[36px] sm:text-[44px] font-extrabold tracking-[-0.02em] leading-[1.1]"
          >
            Rinnovo Patente
          </motion.h1>

          {/* Page Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: entranceEase }}
            className="mt-3 text-white/80 text-lg font-normal"
          >
            Rinnova la tua patente in modo semplice e veloce
          </motion.p>
        </div>
      </section>

      {/* Section 2: Contenuto Rinnovo Patente */}
      <section className="bg-white py-20">
        <div className="section-container">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-[5%]">
            {/* Left Column - 60% */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease: entranceEase }}
              className="lg:w-[60%]"
            >
              {/* Intro Text */}
              <p className="text-[#1a1a1a] text-lg leading-[1.8] mb-6">
                La validit&agrave; delle patenti di guida viene confermata a seguito di una visita medica effettuata da un medico autorizzato per l'accertamento dei requisiti psicofisici del conducente.
              </p>

              {/* Info Box — Sede */}
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: 0.15, ease: entranceEase }}
                className="flex items-start gap-3 bg-[#f8f9ff] border-l-4 border-blue rounded-xl px-6 py-5 mb-6"
              >
                <MapPin size={20} className="text-blue mt-0.5 flex-shrink-0" />
                <p className="text-navy text-base font-medium">
                  La visita medica viene effettuata presso la nostra sede.
                </p>
              </motion.div>

              {/* Alert Box — Prenotazione */}
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: 0.3, ease: entranceEase }}
                className="flex items-start gap-3 bg-[#fffbeb] border-l-4 border-amber-500 rounded-xl px-6 py-5 mb-8"
              >
                <Clock size={20} className="text-amber-500 mt-0.5 flex-shrink-0" />
                <p className="text-amber-700 text-base font-semibold">
                  E&apos; indispensabile la prenotazione
                </p>
              </motion.div>

              {/* Prenotazione Title */}
              <h2 className="text-navy text-[28px] font-bold mb-5">
                Modalit&agrave; di prenotazione
              </h2>

              {/* Prenotazione Intro */}
              <p className="text-[#1a1a1a] text-base mb-4">
                E&apos; possibile effettuare la prenotazione:
              </p>

              {/* Prenotazione List */}
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-blue mt-1 flex-shrink-0" />
                  <span className="text-[#1a1a1a] text-base leading-[1.8]">
                    di persona presso l&apos;autoscuola
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-blue mt-1 flex-shrink-0" />
                  <span className="text-[#1a1a1a] text-base leading-[1.8]">
                    compilando il modulo presente in questo stesso sito web
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-blue mt-1 flex-shrink-0" />
                  <span className="text-[#1a1a1a] text-base leading-[1.8]">
                    inviando via email oppure via Whatsapp al numero 320 4004783 i seguenti documenti:
                  </span>
                </li>
              </ul>

              {/* Documenti Richiesti */}
              <div className="bg-cream rounded-xl p-6">
                <h3 className="text-navy text-lg font-semibold mb-4">
                  Documenti richiesti
                </h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-3">
                    <CheckCircle size={16} className="text-blue mt-1 flex-shrink-0" />
                    <span className="text-[#1a1a1a] text-[15px] leading-[2.0]">
                      foto patente da rinnovare (fronte)
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle size={16} className="text-blue mt-1 flex-shrink-0" />
                    <span className="text-[#1a1a1a] text-[15px] leading-[2.0]">
                      foto tessera sanitaria (fronte)
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle size={16} className="text-blue mt-1 flex-shrink-0" />
                    <span className="text-[#1a1a1a] text-[15px] leading-[2.0]">
                      fototessera in formato *.jpg
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle size={16} className="text-blue mt-1 flex-shrink-0" />
                    <span className="text-[#1a1a1a] text-[15px] leading-[2.0]">
                      foto della firma realizzata con penna nera su foglio bianco
                    </span>
                  </li>
                </ul>
              </div>

              {/* Privacy Note */}
              <div className="border-t border-[#e5e7eb] pt-4 mt-5">
                <p className="text-text-light text-[13px] italic leading-[1.6]">
                  (*) Con l&apos;invio dei documenti si conferma di aver preso visione e di accettare integralmente la Privacy Policy di Autoscuola Rondinella.
                </p>
              </div>
            </motion.div>

            {/* Right Column - Sticky Card 35% */}
            <motion.aside
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.8, delay: 0.2, ease: entranceEase }}
              className="lg:w-[35%]"
            >
              <div className="lg:sticky lg:top-[100px]">
                <div className="bg-white border border-[#e5e7eb] rounded-2xl p-8 shadow-card">
                  {/* Card Title */}
                  <h3 className="text-navy text-2xl font-bold mb-5">
                    Prenota ora
                  </h3>

                  {/* Card Items */}
                  <div className="space-y-5 mb-8">
                    {/* Sede */}
                    <div className="flex items-start gap-3">
                      <MapPin size={20} className="text-blue mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-text-light text-[13px] font-medium uppercase tracking-wide">
                          Sede
                        </p>
                        <p className="text-[#1a1a1a] text-[15px] font-medium">
                          Viale Matteotti, 476 — Sesto S. Giovanni MI
                        </p>
                      </div>
                    </div>

                    {/* Telefono */}
                    <div className="flex items-start gap-3">
                      <Phone size={20} className="text-blue mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-text-light text-[13px] font-medium uppercase tracking-wide">
                          Telefono
                        </p>
                        <a
                          href="tel:022484025"
                          className="text-navy text-[15px] font-medium hover:underline"
                        >
                          02-2484025
                        </a>
                      </div>
                    </div>

                    {/* WhatsApp */}
                    <div className="flex items-start gap-3">
                      <MessageCircle size={20} className="text-whatsapp mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-text-light text-[13px] font-medium uppercase tracking-wide">
                          WhatsApp
                        </p>
                        <a
                          href="https://wa.me/393204004783"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-navy text-[15px] font-medium hover:underline"
                        >
                          320 4004783
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div className="space-y-3">
                    <a
                      href="https://wa.me/393204004783"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary w-full bg-whatsapp hover:bg-[#20bd5a]"
                      style={{
                        background: '#25D366',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = '#20bd5a';
                        e.currentTarget.style.boxShadow = '0 4px 20px rgba(37, 211, 102, 0.3)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = '#25D366';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <MessageCircle size={18} className="mr-2" />
                      PRENOTA VIA WHATSAPP
                    </a>
                    <a
                      href="tel:022484025"
                      className="btn-secondary w-full"
                    >
                      <Phone size={18} className="mr-2" />
                      O CHIAMACI
                    </a>
                  </div>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>
    </>
  );
}
