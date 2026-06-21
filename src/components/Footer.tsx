import { Link } from 'react-router';
import { Phone, MessageCircle, MapPin } from 'lucide-react';

const quickLinks = [
  { label: 'Home', path: '/' },
  { label: 'Rinnovo Patente', path: '/rinnovo-patente' },
  { label: 'Contatto', path: '/contatto' },
  { label: 'Orari', path: '/orari' },
  { label: 'Privacy Policy', path: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="section-container pt-16 pb-8">
        {/* 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Column 1 - Contatti */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contatti</h3>
            <p className="text-sm font-semibold mb-2">Autoscuola Rondinella</p>
            <div className="flex items-start gap-2 text-sm text-white/70 mb-2">
              <MapPin size={16} className="mt-0.5 flex-shrink-0" />
              <span>
                Viale Matteotti, 476<br />
                20099 Sesto S. Giovanni MI
              </span>
            </div>
            <a
              href="tel:022484025"
              className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors duration-300 mb-2"
            >
              <Phone size={16} />
              Tel: 02-2484025
            </a>
            <a
              href="https://wa.me/393204004783"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors duration-300"
            >
              <MessageCircle size={16} />
              WhatsApp: 320 4004783
            </a>
          </div>

          {/* Column 2 - Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  {link.path === '#' ? (
                    <span className="text-sm text-white/70 hover:text-white hover:underline transition-all duration-300 cursor-default">
                      {link.label}
                    </span>
                  ) : (
                    <Link
                      to={link.path}
                      className="text-sm text-white/70 hover:text-white hover:underline transition-all duration-300"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">Autoscuola Rondinella</h3>
            <p className="text-sm text-white/60 mb-2">
              Educazione Stradale e Servizi al Conducente
            </p>
            <p className="text-sm text-white/60">
              Lun-Ven 9:00-19:00
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 mt-12 pt-6 text-center">
          <p className="text-[13px] text-white/50">
            &copy; 2025 Autoscuola Rondinella. Tutti i diritti riservati.
          </p>
        </div>
      </div>
    </footer>
  );
}
