import { motion } from 'framer-motion'
import { FaPaperPlane, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCommentAlt } from 'react-icons/fa'
import { HiSparkles } from 'react-icons/hi'
import AnimatedBlobs from '../components/AnimatedBlobs'
import { modernTap } from '../components/ClayPressable'

const contactInfo = [
  { icon: <FaEnvelope size={24} className="text-primary" />, title: 'Email', value: 'hello@creativeagency.pk', desc: 'We reply within 24 hours' },
  { icon: <FaPhone size={24} className="text-secondary" />, title: 'Phone', value: '+92 300 1234567', desc: 'Mon-Fri 9am-6pm PKT' },
  { icon: <FaMapMarkerAlt size={24} className="text-accent" />, title: 'Location', value: 'Lahore, Pakistan', desc: 'Serving clients worldwide' },
]

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault()
    alert("Thanks for reaching out! We'll get back to you within 24 hours.")
  }

  return (
    <div>
      {/* HERO */}
      <section className="relative px-4 md:px-8 py-10 md:py-16 overflow-hidden">
        <AnimatedBlobs />
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div>
            <span className="section-badge mb-3 md:mb-4 inline-flex">
              <FaCommentAlt size={14} />
              Get In Touch
            </span>
            <h1 className="text-[2rem] sm:text-5xl md:text-6xl lg:text-7xl leading-[1.15] font-extrabold text-text dark:text-[#f5e6d0] md:leading-tight">
              Let's Create Something{' '}
              <span className="text-primary">Amazing</span> Together <HiSparkles className="inline-block text-amber-400 ml-2 -mt-1" size={36} />
            </h1>
            <p className="text-base md:text-lg lg:text-xl text-text/70 dark:text-[#a89880] mt-4 md:mt-6 max-w-2xl mx-auto">
              Have a project in mind? We'd love to hear about it. Drop us a message and let's make magic happen!
            </p>
          </div>
        </div>
      </section>

      {/* FORM + INFO */}
      <section className="px-4 md:px-8 pb-12 md:pb-20">
        <div className="max-w-4xl mx-auto">
          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="bg-white dark:bg-[#2a1a10] border border-[#f5dcc8]/30 dark:border-[#3d1500] rounded-2xl p-5 md:p-8 lg:p-12 shadow-lg mb-8 md:mb-10">
            <h2 className="text-2xl md:text-3xl font-extrabold text-text dark:text-[#f5e6d0] mb-6 md:mb-8 text-center flex items-center justify-center gap-2">
              Send Us a Message <FaPaperPlane size={20} className="text-primary" />
            </h2>

            <div className="grid md:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-6">
              <div>
                <label className="font-semibold text-sm md:text-base text-text dark:text-[#f5e6d0] block mb-1.5 md:mb-2">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  className="modern-input"
                />
              </div>
              <div>
                <label className="font-semibold text-sm md:text-base text-text dark:text-[#f5e6d0] block mb-1.5 md:mb-2">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  className="modern-input"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-6">
              <div>
                <label className="font-semibold text-sm md:text-base text-text dark:text-[#f5e6d0] block mb-1.5 md:mb-2">Phone Number</label>
                <input
                  type="tel"
                  placeholder="+92 300 1234567"
                  className="modern-input"
                />
              </div>
              <div>
                <label className="font-semibold text-sm md:text-base text-text dark:text-[#f5e6d0] block mb-1.5 md:mb-2">Subject</label>
                <select className="modern-input">
                  <option>Web Design</option>
                  <option>Digital Marketing</option>
                  <option>SEO</option>
                  <option>Branding</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <div className="mb-4 md:mb-6">
              <label className="font-semibold text-sm md:text-base text-text dark:text-[#f5e6d0] block mb-1.5 md:mb-2">Your Message</label>
              <textarea
                required
                rows={4}
                placeholder="Tell us about your project..."
                className="modern-input resize-none"
              />
            </div>

            <motion.button
              type="submit"
              className="modern-btn w-full justify-center text-base md:text-lg py-3.5 md:py-4 gap-2"
              whileTap={modernTap}
            >
              Send Message <FaPaperPlane size={16} />
            </motion.button>
          </form>

          {/* Info Cards */}
          <div className="grid sm:grid-cols-3 gap-4 md:gap-6">
            {contactInfo.map((info, i) => (
              <div key={info.title} className="bg-white dark:bg-[#2a1a10] border border-[#f5dcc8]/30 dark:border-[#3d1500] rounded-xl p-6 text-center shadow-sm">
                <div className="w-14 h-14 bg-[#fef2e4] dark:bg-[#140500] rounded-xl flex items-center justify-center mx-auto mb-4">
                  {info.icon}
                </div>
                <h3 className="font-bold text-lg text-text dark:text-[#f5e6d0]">{info.title}</h3>
                <p className="font-semibold text-primary mt-1 text-sm">{info.value}</p>
                <p className="text-sm text-text/70 dark:text-[#a89880] mt-1">{info.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
