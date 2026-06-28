import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'

export default function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/923001234567"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 bg-[#25D366] rounded-xl p-3 md:p-4 shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
      whileTap={{ scale: 0.92 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp size={24} color="white" className="md:hidden" />
      <FaWhatsapp size={28} color="white" className="hidden md:block" />
    </motion.a>
  )
}
