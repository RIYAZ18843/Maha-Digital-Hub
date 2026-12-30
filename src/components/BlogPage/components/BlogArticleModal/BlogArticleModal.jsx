import { X } from 'lucide-react';

export default function BlogArticleModal({ post, onClose }) {
  if (!post) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-indigo-100 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close article"
          className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 text-[#0A1322] shadow-md hover:bg-white"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="aspect-[16/8] w-full overflow-hidden bg-slate-100">
          <img
            src={post.image}
            alt={post.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8">
          <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-[#4F46E5]">
            {post.category} · {post.date}
          </span>
          <h3
            className="mt-3 text-2xl font-extrabold text-[#0A1322]"
            style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
          >
            {post.title}
          </h3>
          <p className="mt-4 text-[15px] leading-[1.8] text-[#4B5563]">
            {post.excerpt}
          </p>
          <p className="mt-3 text-[15px] leading-[1.8] text-[#4B5563]">
            {post.fullText}
          </p>
        </div>
      </div>
    </div>
  );
}
