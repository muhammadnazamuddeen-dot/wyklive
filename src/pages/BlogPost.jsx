import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaArrowLeft, FaCalendar, FaClock, FaShare, FaFacebook, FaTwitter, FaLinkedin } from 'react-icons/fa'
import { getBlogPost, getIconComponent } from '../data/blogPosts'
import AnimatedBlobs from '../components/AnimatedBlobs'

export default function BlogPost() {
  const { id } = useParams()
  const post = getBlogPost(id)

  if (!post) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-text dark:text-[#f5e6d0] mb-4">Post Not Found</h1>
          <p className="text-text/70 dark:text-[#a89880] mb-6">The article you're looking for doesn't exist.</p>
          <Link to="/blog" className="modern-btn inline-flex gap-2">
            <FaArrowLeft size={14} /> Back to Blog
          </Link>
        </div>
      </div>
    )
  }

  const iconComponent = getIconComponent(post.icon, 64, `text-white`)

  return (
    <div>
      {/* HERO */}
      <section className={`relative px-4 md:px-8 py-16 md:py-20 overflow-hidden bg-gradient-to-br ${post.color}`}>
        <AnimatedBlobs />
        <div className="max-w-4xl mx-auto relative z-10">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-text/60 dark:text-[#a89880] hover:text-primary dark:hover:text-primary font-medium text-sm mb-6 transition-colors"
          >
            <FaArrowLeft size={14} /> Back to Blog
          </Link>

          <span className={`inline-block px-4 py-1.5 rounded-md text-sm font-semibold mb-4 ${post.badgeColor}`}>
            {post.category}
          </span>

          <h1 className="text-[2rem] sm:text-4xl md:text-5xl font-extrabold text-text dark:text-[#f5e6d0] leading-tight mb-4">
            {post.title}
          </h1>

          <div className="flex items-center gap-4 text-sm font-medium text-text/50 dark:text-[#a89880] mb-8">
            <span className="flex items-center gap-1.5">
              <FaCalendar size={14} /> {post.date}
            </span>
            <span className="flex items-center gap-1.5">
              <FaClock size={14} /> {post.readTime}
            </span>
          </div>

          {/* Share buttons */}
          <div className="flex items-center gap-3 mb-8">
            <span className="text-sm font-medium text-text/60 dark:text-[#a89880] flex items-center gap-1.5">
              <FaShare size={12} /> Share
            </span>
            <a href="#" className="w-9 h-9 rounded-lg bg-white dark:bg-[#2a1a10] border border-[#f5dcc8]/30 dark:border-[#3d1500] flex items-center justify-center text-text/60 dark:text-[#a89880] hover:text-primary transition-colors" aria-label="Share on Facebook">
              <FaFacebook size={16} />
            </a>
            <a href="#" className="w-9 h-9 rounded-lg bg-white dark:bg-[#2a1a10] border border-[#f5dcc8]/30 dark:border-[#3d1500] flex items-center justify-center text-text/60 dark:text-[#a89880] hover:text-primary transition-colors" aria-label="Share on Twitter">
              <FaTwitter size={16} />
            </a>
            <a href="#" className="w-9 h-9 rounded-lg bg-white dark:bg-[#2a1a10] border border-[#f5dcc8]/30 dark:border-[#3d1500] flex items-center justify-center text-text/60 dark:text-[#a89880] hover:text-primary transition-colors" aria-label="Share on LinkedIn">
              <FaLinkedin size={16} />
            </a>
          </div>

          {/* Featured icon */}
          <div className="w-24 h-24 bg-white/80 dark:bg-[#2a1a10]/80 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg mx-auto mb-6">
            {iconComponent}
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="px-4 md:px-8 py-12 md:py-16">
        <div className="max-w-3xl mx-auto">
          <motion.div
            key={id}
            className="prose prose-lg max-w-none"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div
              className="blog-content text-text/80 dark:text-[#e0d8d0] leading-relaxed space-y-6"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </motion.div>

          {/* Back to blog */}
          <div className="mt-12 pt-8 border-t border-[#f5dcc8]/30 dark:border-[#3d1500] text-center">
            <Link
              to="/blog"
              className="modern-btn inline-flex gap-2"
            >
              <FaArrowLeft size={14} /> Back to All Articles
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
