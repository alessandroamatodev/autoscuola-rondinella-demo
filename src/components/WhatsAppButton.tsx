import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <motion.a
      href="https://wa.me/393204004783"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{
        delay: 1,
        duration: 0.5,
        ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number],
      }}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
      className="fixed bottom-6 right-6 z-50 w-[60px] h-[60px] rounded-full bg-whatsapp flex items-center justify-center animate-pulse-whatsapp hover:scale-110 transition-transform duration-300"
      style={{
        boxShadow: '0 4px 20px rgba(37, 211, 102, 0.4)',
      }}
    >
      <MessageCircle size={28} className="text-white" fill="white" />

      {/* Tooltip */}
      {showTooltip && (
        <motion.span
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 5 }}
          className="absolute right-[70px] bg-black text-white text-xs px-3 py-2 rounded-lg whitespace-nowrap"
        >
          Scrivici su WhatsApp
        </motion.span>
      )}
    </motion.a>
  );
}
