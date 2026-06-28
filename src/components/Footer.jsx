import { Link } from 'react-router-dom'
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube, FaGlobeAmericas, FaHeart } from 'react-icons/fa'
import wykelogo from '../assets/wyklive.png'

const socialLinks = [
  { icon: <FaFacebook size={20} />, href: '#', label: 'Facebook' },
  { icon: <FaTwitter size={20} />, href: '#', label: 'Twitter' },
  { icon: <FaInstagram size={20} />, href: '#', label: 'Instagram' },
  { icon: <FaLinkedin size={20} />, href: '#', label: 'LinkedIn' },
  { icon: <FaYoutube size={20} />, href: '#', label: 'YouTube' },
]

const footerLinks = {
  Services: ['Web Design', 'Digital Marketing', 'SEO', 'Branding'],
  Company: ['About Us', 'Our Team', 'Careers', 'Press'],
  Support: ['FAQ', 'Contact', 'Privacy Policy', 'Terms of Service'],
}

export default function Footer() {
  return (
    <footer className="bg-[#f5e0cc] dark:bg-[#140500] border-t border-[#f5dcc8]/30 dark:border-[#3d1500] mt-12 md:mt-16 px-4 md:px-8 py-10 md:py-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-8 mb-8 md:mb-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-2 lg:col-span-2">
            <Link to="/" className="flex items-center mb-3 md:mb-4">
              <img
                src={wykelogo}
                alt="Wykelive Logo"
                className="h-10 md:h-12 w-auto"
              />
            </Link>
            <p className="text-text/70 dark:text-[#a89880] mb-5 md:mb-6 max-w-md leading-relaxed text-sm md:text-base">
              We craft stunning digital experiences that help brands grow and connect with their audience. Based in Pakistan, serving clients worldwide.
            </p>
            <div className="flex gap-2 md:gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="bg-white dark:bg-[#2a1a10] rounded-xl p-2.5 md:p-3 border border-[#f5dcc8]/50 dark:border-[#3d1500] text-text/60 dark:text-[#a89880] hover:text-primary dark:hover:text-primary hover:border-primary/50 dark:hover:border-primary/30 transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-bold text-base md:text-lg mb-3 md:mb-4 text-text dark:text-[#f5e6d0]">{title}</h4>
              <ul className="space-y-1 md:space-y-3">
                {links.map((link) => (
                  <li key={link} className="py-1.5 md:py-0">
                    <a href="#" className="text-text/70 dark:text-[#a89880] font-medium text-sm md:text-base hover:text-primary dark:hover:text-primary transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-[#f5dcc8]/40 dark:border-[#3d1500] pt-5 md:pt-6 text-center">
          <p className="text-text/50 dark:text-[#a89880] font-medium text-xs md:text-sm flex items-center justify-center gap-1.5">
            © {new Date().getFullYear()} CreativeAgency. All rights reserved. Made with <FaHeart size={12} className="text-red-500" /> in Pakistan
          </p>
        </div>
      </div>
    </footer>
  )
}
