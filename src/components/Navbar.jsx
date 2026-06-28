import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenuAlt3, HiX, HiMoon, HiSun, HiSparkles } from 'react-icons/hi'
import { useTheme } from '../context/ThemeContext'
import { ClayLinkInline } from './ClayLink'
import wykelogo from '../assets/wyklive.png'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
  { name: 'Blog', path: '/blog' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const { isDark, toggleTheme } = useTheme()

  return (
    <nav className="sticky top-0 z-50 bg-white/90 dark:bg-[#140500]/90 backdrop-blur-lg border-b border-[#f5dcc8]/30 dark:border-[#3d1500] px-3 md:px-8 py-2">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <ClayLinkInline to="/">
          <motion.div
            className="flex items-center"
            whileTap={{ scale: 0.96 }}
          >
            <img
              src={wykelogo}
              alt="Wykelive Logo"
              className="h-10 md:h-12 w-auto"
            />
          </motion.div>
        </ClayLinkInline>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path
            return (
              <ClayLinkInline key={link.path} to={link.path}>
                <span
                  className={`block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary/10 text-primary'
                      : 'text-text/70 dark:text-[#a89880] hover:text-text dark:hover:text-[#f0e8d8] hover:bg-[#fef2e4] dark:hover:bg-[#260d00]/50'
                  }`}
                >
                  {link.name}
                </span>
              </ClayLinkInline>
            )
          })}

          {/* Dark mode toggle */}
          <motion.button
            onClick={toggleTheme}
            className="ml-2 p-2.5 rounded-lg text-text/50 dark:text-[#a89880] hover:bg-[#fef2e4] dark:hover:bg-[#260d00] transition-colors cursor-pointer"
            whileTap={{ scale: 0.92 }}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <HiSun size={20} /> : <HiMoon size={20} />}
          </motion.button>

          <ClayLinkInline to="/contact">
            <span className="modern-btn ml-2 text-xs px-4 py-2 inline-flex gap-1.5">
              <HiSparkles size={14} />
              Get Started
            </span>
          </ClayLinkInline>
        </div>

        {/* Mobile: Hamburger + Theme toggle */}
        <div className="flex md:hidden items-center gap-2">
          <motion.button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-text/50 dark:text-[#a89880] hover:bg-[#fef2e4] dark:hover:bg-[#260d00] transition-colors cursor-pointer"
            whileTap={{ scale: 0.92 }}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <HiSun size={20} /> : <HiMoon size={20} />}
          </motion.button>
          <motion.button
            className="p-2 rounded-lg text-text/50 dark:text-[#a89880] hover:bg-[#fef2e4] dark:hover:bg-[#260d00] transition-colors cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
            whileTap={{ scale: 0.92 }}
            aria-label="Toggle menu"
          >
            {isOpen ? <HiX size={20} /> : <HiMenuAlt3 size={20} />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden mt-3"
          >
            <div className="flex flex-col gap-1 pb-4">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path
                return (
                  <ClayLinkInline key={link.path} to={link.path}>
                    <span
                      onClick={() => setIsOpen(false)}
                      className={`block px-4 py-3.5 rounded-lg font-medium ${
                        isActive
                          ? 'bg-primary/10 text-primary'
                          : 'text-text/70 dark:text-[#a89880]'
                      }`}
                    >
                      {link.name}
                    </span>
                  </ClayLinkInline>
                )
              })}
              <ClayLinkInline to="/contact">
                <span
                  onClick={() => setIsOpen(false)}
                  className="modern-btn text-center mt-2 block"
                >
                  <HiSparkles size={14} />
                  Get Started
                </span>
              </ClayLinkInline>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
