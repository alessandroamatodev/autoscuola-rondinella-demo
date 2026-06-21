import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { Clock, Phone, MessageCircle } from 'lucide-react';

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

const scaleIn = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, delay, ease: entranceEase },
  }),
};

/* ── schedule data (exact from autoscuolarondinella.it) ── */
interface ScheduleRow {
  giorno: string;
  mattina: string;
  pomeriggio: string;
  sera: string;
  isClosed: boolean;
}

const schedule: ScheduleRow[] = [
  { giorno: 'Lunedì', mattina: '9:00 - 10:15', pomeriggio: '14:30 - 17:15', sera: '18:45 - 19:00', isClosed: false },
  { giorno: 'Martedì', mattina: '9:00 - 12:00', pomeriggio: '14:30 - 17:15', sera: '18:45 - 19:00', isClosed: false },
  { giorno: 'Mercoledì', mattina: '9:00 - 12:00', pomeriggio: '14:30 - 18:00', sera: '—', isClosed: false },
  { giorno: 'Giovedì', mattina: '9:00 - 10:15', pomeriggio: '14:30 - 17:15', sera: '18:45 - 19:00', isClosed: false },
  { giorno: 'Venerdì', mattina: '9:00 - 12:00', pomeriggio: '14:30 - 18:00', sera: '—', isClosed: false },
  { giorno: 'Sabato', mattina: 'chiuso', pomeriggio: '—', sera: '—', isClosed: true },
  { giorno: 'Domenica', mattina: 'chiuso', pomeriggio: '—', sera: '—', isClosed: true },
];

export default function Orari() {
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
              <span>Orari Ufficio</span>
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
            Orari Ufficio
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.2}
            className="mt-3 text-lg text-white/80"
          >
            Vieni a trovarci negli orari di apertura
          </motion.p>
        </div>
      </section>

      {/* ═══════ Section 2: Orari Table ═══════ */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Title */}
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            custom={0}
            className="text-3xl font-bold text-navy text-center mb-10"
          >
            Orari di apertura
          </motion.h2>

          {/* Table */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            custom={0.1}
            className="rounded-2xl overflow-hidden shadow-card"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                {/* Table Header */}
                <thead>
                  <tr className="bg-navy">
                    <th className="text-left text-white text-sm font-semibold uppercase tracking-[0.05em] px-6 py-4.5 w-[28%]">
                      Giorno
                    </th>
                    <th className="text-left text-white text-sm font-semibold uppercase tracking-[0.05em] px-6 py-4.5 w-[24%]">
                      Mattina
                    </th>
                    <th className="text-left text-white text-sm font-semibold uppercase tracking-[0.05em] px-6 py-4.5 w-[24%]">
                      Pomeriggio
                    </th>
                    <th className="text-left text-white text-sm font-semibold uppercase tracking-[0.05em] px-6 py-4.5 w-[24%]">
                      Sera
                    </th>
                  </tr>
                </thead>

                {/* Table Body */}
                <tbody>
                  {schedule.map((row, i) => (
                    <motion.tr
                      key={row.giorno}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: 0.4,
                        delay: 0.15 + i * 0.05,
                        ease: entranceEase,
                      }}
                      className={`
                        border-b border-[#e5e7eb] transition-colors duration-200
                        ${row.isClosed ? 'bg-[#fafafa]' : 'hover:bg-[#f8f9ff]'}
                        ${i === schedule.length - 1 ? 'border-b-0' : ''}
                      `}
                    >
                      <td className={`px-6 py-4.5 text-[15px] ${row.isClosed ? 'text-[#6b7280]' : 'text-[#1a1a1a]'}`}>
                        {row.giorno}
                      </td>
                      <td className="px-6 py-4.5 text-[15px]">
                        {row.isClosed ? (
                          <span className="text-sm font-medium text-[#6b7280] italic">
                            {row.mattina}
                          </span>
                        ) : (
                          <span className="text-[#1a1a1a]">{row.mattina}</span>
                        )}
                      </td>
                      <td className={`px-6 py-4.5 text-[15px] ${row.pomeriggio === '—' ? 'text-[#6b7280]' : 'text-[#1a1a1a]'}`}>
                        {row.pomeriggio}
                      </td>
                      <td className={`px-6 py-4.5 text-[15px] ${row.sera === '—' ? 'text-[#6b7280]' : 'text-[#1a1a1a]'}`}>
                        {row.sera}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Info Box */}
          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            custom={0.3}
            className="mt-10 bg-cream rounded-2xl p-8 text-center"
          >
            <Clock size={28} className="text-blue mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-navy mb-2">Note</h3>
            <p className="text-[15px] text-[#1a1a1a] leading-relaxed">
              Gli orari possono variare in occasione di festività. Per conferme contattaci via telefono al{' '}
              <a href="tel:022484025" className="text-blue hover:underline transition-colors duration-300">
                02-2484025
              </a>
              {' '}o via WhatsApp al{' '}
              <a
                href="https://wa.me/393204004783"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue hover:underline transition-colors duration-300"
              >
                320 4004783
              </a>
              .
            </p>
          </motion.div>

          {/* CTA Row */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            custom={0.4}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/contatto" className="btn-primary">
              CONTATTACI
            </Link>
            <Link to="/rinnovo-patente" className="btn-secondary">
              RINNOVO PATENTE
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
