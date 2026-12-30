import { BLOG_CATEGORIES } from '../../data';

export default function BlogHeaderSection({ selectedCategory, onSelectCategory }) {
  return (
    <section className="pt-12 pb-8 sm:pt-16 sm:pb-10">
      <div className="mx-auto max-w-[1440px] px-5 text-center sm:px-9">
        <h1
          className="text-3xl font-extrabold tracking-[-0.025em] text-[#0A1322] sm:text-5xl"
          style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
        >
          Digital Marketing{' '}
          <span className="bg-gradient-to-r from-[#1E5EFF] via-[#3B52F8] to-[#4F46E5] bg-clip-text text-transparent">
            Blogs
          </span>
        </h1>
        <p className="mx-auto mt-4 max-w-3xl text-[15px] leading-[1.75] text-[#4B5563]">
          Welcome to the <strong>Maha Digital Hub</strong> Blog, your go-to
          source for the latest tips, trends, and strategies in web design, SEO,
          AI in digital marketing, and branding. Here, we share expert insights,
          success stories, and practical advice to help businesses grow online.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {BLOG_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onSelectCategory(cat)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-[#1E5EFF] to-[#4F46E5] text-white shadow-sm'
                    : 'border border-indigo-200/80 bg-white text-[#1E293B] hover:border-[#4F46E5] hover:text-[#4F46E5]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
