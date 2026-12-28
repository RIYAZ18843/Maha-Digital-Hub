import { cn } from '@/lib/utils';

const DEFAULT_BLOG_CARDS = [
  {
    title: 'Color Psychology in UI: How to Choose the Right Palette',
    category: 'UI/UX design',
    image:
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Understanding Typography: Crafting a Visual Voice for Your Brand',
    category: 'Branding',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Design Thinking in Practice: How to Solve Real User Problems',
    category: 'Product Design',
    image:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
  },
];

export function EditorialCard({
  image,
  alt = '',
  visual,
  title,
  category,
  description,
  className = '',
}) {
  return (
    <article
      className={cn(
        'group w-full transition duration-300 hover:-translate-y-0.5',
        className
      )}
    >
      {visual ? (
        <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_2px_10px_rgba(15,23,42,0.03)] transition-shadow duration-300 group-hover:border-indigo-200/80 group-hover:shadow-[0_14px_30px_-14px_rgba(79,70,229,0.22)]">
          {visual}
        </div>
      ) : (
        <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-100">
          <img
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            src={image}
            alt={alt || title}
            loading="lazy"
          />
        </div>
      )}

      <h3 className="mt-3.5 text-[16px] font-semibold leading-snug tracking-[-0.015em] text-[#0A1322]">
        {title}
      </h3>

      {category && (
        <p className="mt-1 text-[12px] font-medium text-[#4F46E5]">
          {category}
        </p>
      )}

      {description && (
        <p className="mt-1.5 text-[13.5px] leading-[1.55] text-slate-600">
          {description}
        </p>
      )}
    </article>
  );
}

export default function CardsShowcase({
  heading = 'Latest Blog',
  subtitle = 'Stay ahead of the curve with fresh content on code, design, startups, and everything in between.',
  items = DEFAULT_BLOG_CARDS,
  className = '',
}) {
  return (
    <div className={cn('flex w-full flex-col items-center', className)}>
      <h2 className="text-3xl font-semibold text-[#0A1322]">{heading}</h2>
      <p className="mt-2 max-w-lg text-center text-sm text-slate-500">
        {subtitle}
      </p>

      <div className="mt-10 grid w-full max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <EditorialCard
            key={item.title}
            image={item.image}
            visual={item.visual}
            title={item.title}
            category={item.category}
            description={item.description}
          />
        ))}
      </div>
    </div>
  );
}
