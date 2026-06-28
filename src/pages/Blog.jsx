import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaSearch, FaArrowRight, FaClock, FaCalendar, FaPenFancy, FaBookOpen } from 'react-icons/fa'
import { blogPosts, getIconComponent } from '../data/blogPosts'
import AnimatedBlobs from '../components/AnimatedBlobs'
import { modernTap, modernCardTap } from '../components/ClayPressable'

const categories = ['All', 'Web Design', 'Marketing', 'SEO', 'Branding', 'Tech']

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div>
      {/* HERO */}
      <section className="relative px-4 md:px-8 py-10 md:py-16 overflow-hidden">
        <AnimatedBlobs />
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div>
            <span className="section-badge mb-3 md:mb-4 inline-flex">
              <FaPenFancy size={14} />
              Our Blog
            </span>
            <h1 className="text-[2rem] sm:text-5xl md:text-6xl lg:text-7xl leading-[1.15] font-extrabold text-text dark:text-[#f5e6d0] md:leading-tight">
              Insights &{' '}
              <span className="text-primary">Inspiration</span> <FaBookOpen className="inline-block text-primary ml-2 -mt-1" size={36} />
            </h1>
            <p className="text-base md:text-lg lg:text-xl text-text/70 dark:text-[#a89880] mt-4 md:mt-6 max-w-2xl mx-auto">
              Stay ahead with the latest trends, tips, and strategies in web design, marketing, and digital growth.
            </p>
          </div>
        </div>
      </section>

      {/* SEARCH + FILTERS */}
      <section className="px-4 md:px-8 pb-6 md:pb-8">
        <div className="max-w-7xl mx-auto">
          {/* Search Bar */}
          <div className="max-w-xl mx-auto mb-6 md:mb-8">
            <div className="relative">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-text/50 dark:text-[#a89880]" size={16} />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="modern-input pl-11"
              />
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-8 md:mb-10">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 md:px-6 py-2 md:py-2.5 rounded-lg font-medium text-xs md:text-sm transition-colors ${
                  activeCategory === cat
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-white dark:bg-[#2a1a10] text-text/70 dark:text-[#a89880] border border-[#f5dcc8]/30 dark:border-[#3d1500] hover:border-primary/30 dark:hover:border-primary/30'
                }`}
                whileTap={modernTap}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* BLOG GRID */}
      <section className="px-4 md:px-8 pb-12 md:pb-20">
        <div className="max-w-7xl mx-auto">
          {filteredPosts.length === 0 ? (
            <div className="text-center py-12 md:py-16">
              <div className="w-20 h-20 bg-[#fef2e4] dark:bg-[#2a1a10] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FaSearch size={32} className="text-text/50 dark:text-[#a89880]" />
              </div>
              <p className="text-lg md:text-xl font-bold text-text/70 dark:text-[#a89880]">No articles found matching your search.</p>
              <motion.button
                onClick={() => { setSearchQuery(''); setActiveCategory('All') }}
                className="modern-btn mt-4"
                whileTap={modernTap}
              >
                Reset Filters
              </motion.button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {filteredPosts.map((post) => (
                <motion.article
                  key={post.id}
                  className="bg-white dark:bg-[#2a1a10] border border-[#f5dcc8]/30 dark:border-[#3d1500] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
                  whileTap={modernCardTap}
                  onClick={() => navigate(`/blog/${post.id}`)}
                >
                  {/* Image Thumbnail */}
                  <div className={`h-48 bg-gradient-to-br ${post.color} flex items-center justify-center`}>
                    {getIconComponent(post.icon, 48, 'text-white/80')}
                  </div>

                  <div className="p-5">
                    {/* Category Badge */}
                    <span className={`inline-block px-3 py-1 rounded-md text-xs font-semibold mb-3 ${post.badgeColor}`}>
                      {post.category}
                    </span>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-text dark:text-[#f5e6d0] mb-3 leading-snug">
                      {post.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-text/70 dark:text-[#a89880] text-sm leading-relaxed mb-4">
                      {post.excerpt}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center gap-4 text-xs font-medium text-text/50 dark:text-[#a89880] mb-4">
                      <span className="flex items-center gap-1.5">
                        <FaCalendar size={12} /> {post.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <FaClock size={12} /> {post.readTime}
                      </span>
                    </div>

                    {/* Read More */}
                    <motion.button
                      className="modern-btn text-sm px-5 py-2.5 w-full mt-2"
                      whileTap={modernTap}
                      onClick={(e) => { e.stopPropagation(); navigate(`/blog/${post.id}`) }}
                    >
                      Read More <FaArrowRight size={14} />
                    </motion.button>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
