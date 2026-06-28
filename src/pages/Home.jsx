import { FaArrowRight, FaRocket, FaPalette, FaChartLine, FaSearch, FaBullseye, FaStar, FaCommentAlt, FaChartBar } from 'react-icons/fa'
import { HiSparkles } from 'react-icons/hi'
import AnimatedBlobs from '../components/AnimatedBlobs'
import { ClayLink, modernCardTap } from '../components/ClayPressable'
import { motion } from 'framer-motion'

const services = [
  {
    title: 'Web Design',
    desc: 'Stunning, responsive websites that captivate your audience and drive conversions.',
    icon: 'palette',
  },
  {
    title: 'Digital Marketing',
    desc: 'Data-driven strategies that boost your online presence and ROI.',
    icon: 'chart',
  },
  {
    title: 'SEO Optimization',
    desc: 'Dominate search rankings with our proven SEO techniques.',
    icon: 'search',
  },
  {
    title: 'Branding',
    desc: 'Memorable brand identities that tell your unique story.',
    icon: 'sparkles',
  },
]

const stats = [
  { number: '500+', label: 'Projects Done' },
  { number: '200+', label: 'Happy Clients' },
  { number: '8+', label: 'Years Experience' },
]

const testimonials = [
  {
    quote: 'CreativeAgency transformed our online presence completely. Our traffic increased by 300% in just 3 months!',
    name: 'Sarah Ahmed',
    role: 'CEO, TechSolve Pakistan',
    color: 'from-[#fef2e4] to-[#f5e0cc]',
    rating: 5,
  },
  {
    quote: 'The team delivered beyond our expectations. Professional, creative, and incredibly responsive.',
    name: 'Usman Khan',
    role: 'Founder, Brandify',
    color: 'from-[#f5e0cc] to-[#f5dcc8]/40',
    rating: 5,
  },
  {
    quote: "Best agency we've worked with. Their design aesthetic is absolutely stunning!",
    name: 'Ayesha Malik',
    role: 'Marketing Director, GrowthHub',
    color: 'from-[#f5dcc8]/30 to-[#edcbb0]/20',
    rating: 5,
  },
  {
    quote: 'Our SEO rankings went from page 5 to page 1 within weeks. Highly recommended!',
    name: 'Hassan Raza',
    role: 'CTO, WebCraft',
    color: 'from-[#edcbb0]/30 to-[#f5dcc8]/40',
    rating: 5,
  },
]

const serviceIcons = {
  palette: <FaPalette size={32} className="text-primary" />,
  chart: <FaChartLine size={32} className="text-primary" />,
  search: <FaSearch size={32} className="text-primary" />,
  sparkles: <HiSparkles size={32} className="text-primary" />,
}

export default function Home() {
  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative min-h-[70vh] md:min-h-[85vh] flex items-center px-4 md:px-8 pt-6 pb-12 md:pb-16 overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <img
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&q=80"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/70 to-transparent dark:from-[#140500]/90 dark:via-[#140500]/70 dark:to-transparent" />
        </div>
        <AnimatedBlobs />
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="max-w-3xl mx-auto">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#fef2e4] dark:bg-[#2a1a10] border border-[#f5dcc8]/30 dark:border-[#3d1500] rounded-full px-3.5 md:px-4 py-2 mb-5 md:mb-6">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="font-medium text-xs md:text-sm text-primary">Available for new projects</span>
              </div>

              <h1 className="text-[2rem] sm:text-5xl md:text-6xl lg:text-7xl leading-[1.15] font-extrabold text-text dark:text-[#f5e6d0] md:leading-tight mb-4 md:mb-6">
                We Build{' '}
                <span className="text-primary">Digital</span>{' '}
                Dreams <FaRocket className="inline-block text-primary ml-1 -mt-1" size={36} />
              </h1>

              <p className="text-base md:text-lg lg:text-xl text-text/70 dark:text-[#a89880] mb-6 md:mb-8 leading-relaxed max-w-lg">
                We craft stunning websites, powerful brands, and data-driven marketing strategies that help businesses grow and shine online.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 md:gap-4">
                <ClayLink to="/contact">
                  <span className="modern-btn text-base md:text-lg px-6 md:px-8 py-3.5 md:py-4 inline-flex w-full sm:w-auto justify-center gap-2">
                    Start Your Project <FaBullseye size={16} />
                  </span>
                </ClayLink>
                <ClayLink to="/about" variant="light">
                  <span className="modern-btn-outline text-base md:text-lg px-6 md:px-8 py-3.5 md:py-4 inline-flex w-full sm:w-auto justify-center gap-2">
                    Learn More <FaArrowRight size={14} />
                  </span>
                </ClayLink>
              </div>

              {/* Stat cards */}
              <div className="flex flex-wrap gap-3 md:gap-4 mt-8 md:mt-10">
                <motion.div className="bg-white dark:bg-[#2a1a10] border border-[#f5dcc8]/30 dark:border-[#3d1500] rounded-xl px-4 md:px-5 py-3 md:py-4 flex-1 min-w-[90px] text-center shadow-sm cursor-pointer" whileTap={modernCardTap}>
                  <p className="font-extrabold text-xl md:text-2xl text-primary">200+</p>
                  <p className="text-[11px] md:text-sm font-medium text-text/70 dark:text-[#a89880]">Clients</p>
                </motion.div>
                <motion.div className="bg-white dark:bg-[#2a1a10] border border-[#f5dcc8]/30 dark:border-[#3d1500] rounded-xl px-4 md:px-5 py-3 md:py-4 flex-1 min-w-[90px] text-center shadow-sm cursor-pointer" whileTap={modernCardTap}>
                  <p className="font-extrabold text-xl md:text-2xl text-primary flex items-center justify-center gap-1"><FaStar size={18} className="text-primary/70" /> 5.0</p>
                  <p className="text-[11px] md:text-sm font-medium text-text/70 dark:text-[#a89880]">Rating</p>
                </motion.div>
                <motion.div className="bg-white dark:bg-[#2a1a10] border border-[#f5dcc8]/30 dark:border-[#3d1500] rounded-xl px-4 md:px-5 py-3 md:py-4 flex-1 min-w-[90px] text-center shadow-sm cursor-pointer" whileTap={modernCardTap}>
                  <p className="font-extrabold text-xl md:text-2xl text-primary">8+</p>
                  <p className="text-[11px] md:text-sm font-medium text-text/70 dark:text-[#a89880]">Years</p>
                </motion.div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="px-4 md:px-8 py-12 md:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 md:mb-14">
            <span className="section-badge mb-3 md:mb-4 inline-flex">
              <HiSparkles size={14} />
              What We Offer
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-text dark:text-[#f5e6d0]">What We Do</h2>
            <p className="text-text/70 dark:text-[#a89880] mt-3 md:mt-4 max-w-xl mx-auto text-base md:text-lg">
              We deliver end-to-end digital solutions that make your brand stand out.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                className="bg-white dark:bg-[#2a1a10] border border-[#f5dcc8]/30 dark:border-[#3d1500] rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
                whileTap={modernCardTap}
              >
                <div className="w-14 h-14 bg-[#fef2e4] dark:bg-[#140500] rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#f5e0cc] dark:group-hover:bg-[#260d00]/60 transition-colors">
                  {serviceIcons[service.icon]}
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-3">{service.title}</h3>
                <p className="text-text/70 dark:text-[#a89880] leading-relaxed text-sm">{service.desc}</p>
                <div className="mt-4 flex items-center gap-2 text-primary font-semibold text-sm">
                  Learn More <FaArrowRight size={12} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US / STATS */}
      <section className="px-4 md:px-8 py-16 md:py-20 bg-[#f5e0cc]/50 dark:bg-[#140500]/80">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 md:mb-14">
            <span className="section-badge mb-3 md:mb-4 inline-flex">
              <FaChartBar size={14} />
              By The Numbers
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-text dark:text-[#f5e6d0]">Why Choose Us?</h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 md:gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="bg-white dark:bg-[#2a1a10] border border-[#f5dcc8]/30 dark:border-[#3d1500] rounded-xl py-8 md:py-10 px-6 text-center shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                whileTap={modernCardTap}
              >
                <p className="text-5xl md:text-6xl font-extrabold text-primary mb-2">{stat.number}</p>
                <p className="text-lg font-semibold text-text/70 dark:text-[#a89880]">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="px-4 md:px-8 py-12 md:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 md:mb-14">
            <span className="section-badge mb-3 md:mb-4 inline-flex">
              <FaCommentAlt size={14} />
              Client Love
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-text dark:text-[#f5e6d0]">What Our Clients Say</h2>
          </div>

          <div className="flex gap-4 md:gap-6 overflow-x-auto pb-4 md:pb-6 snap-x snap-mandatory -mx-4 px-4 scrollbar-hide">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                className="bg-white dark:bg-[#2a1a10] border border-[#f5dcc8]/30 dark:border-[#3d1500] rounded-xl p-6 min-w-[280px] sm:min-w-[320px] md:min-w-[380px] snap-start flex-shrink-0 shadow-sm cursor-pointer"
                whileTap={modernCardTap}
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <FaStar key={idx} size={16} className="text-amber-400" />
                  ))}
                </div>
                <p className="text-text/80 dark:text-[#a89880] leading-relaxed mb-5 md:mb-6 italic text-sm md:text-base">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center`}>
                    <span className="text-sm font-bold text-text">{t.name.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="font-bold text-text dark:text-[#f5e6d0]">{t.name}</p>
                    <p className="text-sm font-medium text-text/70 dark:text-[#a89880]">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="px-4 md:px-8 pb-12 md:pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-primary to-primary-dark rounded-2xl p-8 md:p-16 shadow-xl text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 text-6xl md:text-8xl opacity-5">
              <HiSparkles size={80} className="text-white" />
            </div>
            <div className="absolute bottom-0 left-0 text-6xl md:text-8xl opacity-5">
              <FaRocket size={80} className="text-white" />
            </div>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-extrabold text-white mb-3 md:mb-4 relative z-10 flex items-center justify-center gap-3">
              Ready to Grow? <FaRocket size={36} className="inline-block" />
            </h2>
            <p className="text-white/80 text-sm md:text-lg mb-6 md:mb-8 max-w-lg mx-auto relative z-10">
              Let's turn your vision into reality. Get a free consultation today!
            </p>
            <ClayLink to="/contact">
              <span className="bg-white text-primary font-bold px-8 md:px-10 py-3.5 md:py-4 rounded-xl shadow-lg inline-flex items-center gap-2 relative z-10 text-sm md:text-base hover:shadow-xl transition-shadow">
                Get Your Free Quote <FaBullseye size={16} />
              </span>
            </ClayLink>
          </div>
        </div>
      </section>
    </div>
  )
}
