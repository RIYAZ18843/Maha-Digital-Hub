import { motion } from 'framer-motion';
import { Calendar, Clock } from 'lucide-react';

export default function BlogGridSection({
  posts,
  currentPage,
  onPageChange,
  onReadPost,
}) {
  return (
    <section className="pb-16 sm:pb-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-9">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: (idx % 3) * 0.05 }}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-indigo-100 bg-white shadow-lg shadow-indigo-950/5 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#4F46E5] shadow-xs backdrop-blur-xs">
                    {post.category}
                  </span>
                </div>

                <div className="p-6 pb-2">
                  <div className="flex items-center gap-3 text-[11.5px] font-medium text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {post.date}
                    </span>
                    <span>&middot;</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  <h2
                    className="mt-2.5 text-lg font-bold leading-snug text-[#0A1322]"
                    style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
                  >
                    {post.title}
                  </h2>

                  <p className="mt-3 text-[13.5px] leading-[1.7] text-[#4B5563]">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pt-3 pb-6">
                <button
                  type="button"
                  onClick={() => onReadPost(post)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#1E5EFF] to-[#4F46E5] px-4 py-2 text-xs font-bold text-white shadow-xs transition-opacity hover:opacity-90"
                >
                  <span>Read More &raquo;</span>
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-2 text-sm font-semibold">
          <button
            type="button"
            onClick={() => onPageChange(Math.max(1, currentPage - 1))}
            className="rounded-lg px-3 py-1.5 text-slate-500 hover:text-[#4F46E5]"
          >
            &laquo; Previous
          </button>
          {[1, 2, 3].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => onPageChange(num)}
              className={`h-8 w-8 rounded-lg text-xs font-bold transition-colors ${
                currentPage === num
                  ? 'bg-[#4F46E5] text-white'
                  : 'text-[#0A1322] hover:bg-indigo-50 hover:text-[#4F46E5]'
              }`}
            >
              {num}
            </button>
          ))}
          <button
            type="button"
            onClick={() => onPageChange(Math.min(3, currentPage + 1))}
            className="rounded-lg px-3 py-1.5 text-slate-500 hover:text-[#4F46E5]"
          >
            Next &raquo;
          </button>
        </div>
      </div>
    </section>
  );
}
