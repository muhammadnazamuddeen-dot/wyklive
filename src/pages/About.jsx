import { motion } from 'framer-motion'
import { FaArrowRight, FaRocket, FaPalette, FaCode, FaFlask, FaStar, FaGem, FaLightbulb, FaHandshake, FaBullseye, FaHeart, FaUsers, FaCalendarAlt, FaBuilding, FaGlobeAmericas, FaMapMarkerAlt } from 'react-icons/fa'
import { HiSparkles } from 'react-icons/hi'
import AnimatedBlobs from '../components/AnimatedBlobs'
import { ClayLink, modernCardTap } from '../components/ClayPressable'

const team = [
  { name: 'Ali Hassan', role: 'CEO & Founder', desc: 'Visionary leader with 10+ years in digital', icon: <FaRocket size={28} className="text-primary" />, color: 'from-[#fef2e4] to-[#f5e0cc]' },
  { name: 'Fatima Khan', role: 'Creative Director', desc: 'Award-winning designer & brand strategist', icon: <FaPalette size={28} className="text-primary" />, color: 'from-[#f5e0cc] to-[#f5dcc8]/40' },
  { name: 'Omar Rizvi', role: 'Lead Developer', desc: 'Full-stack wizard & tech innovator', icon: <FaCode size={28} className="text-primary" />, color: 'from-[#f5dcc8]/30 to-[#edcbb0]/20' },
  { name: 'Zara Ahmed', role: 'Marketing Guru', desc: 'Data-driven marketing specialist', icon: <FaFlask size={28} className="text-primary" />, color: 'from-[#edcbb0]/30 to-[#f5dcc8]/40' },
]

const stats = [
  { number: '500+', label: 'Projects', icon: <FaRocket size={24} className="text-primary" /> },
  { number: '200+', label: 'Clients', icon: <FaHandshake size={24} className="text-primary" /> },
  { number: '8+', label: 'Years', icon: <FaCalendarAlt size={24} className="text-primary" /> },
  { number: '50+', label: 'Team Members', icon: <FaUsers size={24} className="text-primary" /> },
]

const values = [
  { icon: <FaLightbulb size={28} className="text-primary" />, title: 'Innovation', desc: 'We push boundaries and embrace cutting-edge technologies to deliver unique solutions.' },
  { icon: <FaHandshake size={28} className="text-primary" />, title: 'Collaboration', desc: 'We work hand-in-hand with our clients, treating their vision as our own.' },
  { icon: <FaBullseye size={28} className="text-primary" />, title: 'Excellence', desc: 'We never settle for "good enough." Every pixel, every line of code matters.' },
  { icon: <FaHeart size={28} className="text-primary" />, title: 'Passion', desc: 'We genuinely love what we do, and it shows in every project we deliver.' },
]

export default function About() {
  return (
    <div>
      {/* HERO */}
      <section className="relative px-4 md:px-8 py-10 md:py-16 overflow-hidden">
        <AnimatedBlobs />
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div>
            <span className="section-badge mb-3 md:mb-4 inline-flex">
              <HiSparkles size={14} />
              About Us
            </span>
            <h1 className="text-[2rem] sm:text-5xl md:text-6xl lg:text-7xl leading-[1.15] font-extrabold text-text dark:text-[#f5e6d0] md:leading-tight">
              We're on a Mission to{' '}
              <span className="text-primary">Transform</span>{' '}
              Brands <FaRocket className="inline-block text-primary ml-2 -mt-1" size={40} />
            </h1>
            <p className="text-base md:text-lg lg:text-xl text-text/70 dark:text-[#a89880] mt-4 md:mt-6 max-w-2xl mx-auto">
              A passionate team of creatives, developers, and strategists dedicated to helping businesses thrive in the digital world.
            </p>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="px-4 md:px-8 py-12 md:py-20 bg-[#f5e0cc]/50 dark:bg-[#140500]/80">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <span className="font-bold text-xs md:text-sm text-primary uppercase tracking-wider">Our Story</span>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-text dark:text-[#f5e6d0] mt-2 mb-4 md:mb-6">
                From a Small Dream to a <span className="text-primary">Global Impact</span>
              </h2>
              <div className="space-y-3 md:space-y-4 text-text/70 dark:text-[#a89880] leading-relaxed text-sm md:text-base">
                <p>
                  CreativeAgency was born in 2018 in Lahore, Pakistan, with a simple belief: great design 
                  should be accessible to every business. What started as two friends working from a coffee shop 
                  has grown into a full-service digital agency serving clients across the globe.
                </p>
                <p>
                  Today, we're a diverse team of 50+ talented individuals who eat, sleep, and breathe digital. 
                  From startups to established enterprises, we've helped 200+ brands find their voice, build 
                  their presence, and achieve remarkable growth.
                </p>
                <p>
                  Our secret? We combine data-driven strategies with creative flair, delivering solutions that 
                  not only look stunning but actually perform. We don't just build websites — we build experiences 
                  that leave lasting impressions. <HiSparkles className="inline-block text-primary/60" size={16} />
                </p>
              </div>
              <ClayLink to="/contact" variant="light">
                <span className="modern-btn mt-5 md:mt-6 inline-flex w-full sm:w-auto justify-center gap-2">
                  Let's Work Together <FaArrowRight size={14} />
                </span>
              </ClayLink>
            </div>

            <div className="flex justify-center order-first md:order-last">
              <div className="bg-white dark:bg-[#2a1a10] border border-[#f5dcc8]/30 dark:border-[#3d1500] rounded-2xl p-6 md:p-8 shadow-lg text-center max-w-sm w-full">
                <div className="w-20 h-20 bg-gradient-to-br from-[#fef2e4] to-[#f5e0cc] dark:from-[#260d00] dark:to-[#2a1a10] rounded-2xl flex items-center justify-center mx-auto mb-4 md:mb-6">
                  <FaBuilding size={36} className="text-primary" />
                </div>
                <h3 className="font-extrabold text-xl md:text-2xl text-text dark:text-[#f5e6d0]">CreativeAgency</h3>
                <p className="text-text/70 dark:text-[#a89880] font-medium text-sm md:text-base mt-1 md:mt-2 flex items-center justify-center gap-1.5">
                  <FaMapMarkerAlt size={14} className="text-primary" /> Est. 2018 · Lahore, Pakistan
                </p>
                <div className="mt-4 md:mt-6 flex justify-center gap-4">
                  <span className="w-10 h-10 rounded-full bg-gradient-to-br from-green-100 to-white dark:from-green-900/30 dark:to-[#2a1a10] flex items-center justify-center text-sm font-bold text-green-700 dark:text-green-300 border border-green-200 dark:border-green-800/50">PK</span>
                  <span className="w-10 h-10 rounded-full bg-gradient-to-br from-[#fef2e4] to-[#f5e0cc] dark:from-[#260d00] dark:to-[#2a1a10] flex items-center justify-center"><FaGlobeAmericas size={18} className="text-primary" /></span>
                  <span className="w-10 h-10 rounded-full bg-gradient-to-br from-[#f5dcc8]/40 to-[#edcbb0]/30 dark:from-[#3d1500] dark:to-[#5a2010] flex items-center justify-center"><FaRocket size={18} className="text-primary" /></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS ROW */}
      <section className="px-4 md:px-8 py-10 md:py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {stats.map((stat, i) => (
              <div key={stat.label} className="bg-white dark:bg-[#2a1a10] border border-[#f5dcc8]/30 dark:border-[#3d1500] rounded-xl text-center py-6 md:py-8 px-4 shadow-sm">
                <div className="w-12 h-12 bg-[#fef2e4] dark:bg-[#140500] rounded-xl flex items-center justify-center mx-auto mb-3">
                  {stat.icon}
                </div>
                <p className="text-3xl md:text-4xl font-extrabold text-primary">{stat.number}</p>
                <p className="font-semibold text-text/70 dark:text-[#a89880] mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="px-4 md:px-8 py-12 md:py-20 bg-[#f5e0cc]/50 dark:bg-[#140500]/80">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 md:mb-14">
            <span className="section-badge mb-3 md:mb-4 inline-flex">
              <FaStar size={14} />
              Meet The Team
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-text dark:text-[#f5e6d0]">Our Superstars <FaStar className="inline-block text-primary/60 ml-1 -mt-1" size={28} /></h2>
            <p className="text-text/70 dark:text-[#a89880] mt-3 md:mt-4 max-w-xl mx-auto text-base md:text-lg">
              The creative minds behind every successful project.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                className="bg-white dark:bg-[#2a1a10] border border-[#f5dcc8]/30 dark:border-[#3d1500] rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
                whileTap={modernCardTap}
              >
                <div className={`w-20 h-20 bg-gradient-to-br ${member.color} rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow`}>
                  {member.icon}
                </div>
                <h3 className="text-xl font-bold text-text dark:text-[#f5e6d0]">{member.name}</h3>
                <p className="text-primary font-semibold text-sm mt-1">{member.role}</p>
                <p className="text-text/70 dark:text-[#a89880] text-sm mt-2 leading-relaxed">{member.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="px-4 md:px-8 py-12 md:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 md:mb-14">
            <span className="section-badge mb-3 md:mb-4 inline-flex">
              <FaGem size={14} />
              Our Values
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-text dark:text-[#f5e6d0]">What Drives Us</h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
            {values.map((value, i) => (
              <div key={value.title} className="bg-white dark:bg-[#2a1a10] border border-[#f5dcc8]/30 dark:border-[#3d1500] rounded-xl p-6 flex gap-5 items-start shadow-sm">
                <div className="w-14 h-14 bg-[#fef2e4] dark:bg-[#140500] rounded-xl flex items-center justify-center flex-shrink-0">
                  {value.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-text dark:text-[#f5e6d0] mb-2">{value.title}</h3>
                  <p className="text-text/70 dark:text-[#a89880] leading-relaxed">{value.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
