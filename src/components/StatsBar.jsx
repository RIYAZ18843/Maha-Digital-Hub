import { motion } from 'framer-motion';

const STATS = [
  {
    value: '7–10d',
    labelTop: 'Launch',
    labelBottom: 'Delivery',
  },
  {
    value: '100%',
    labelTop: 'Code',
    labelBottom: 'Ownership',
  },
  {
    value: '24h',
    labelTop: 'Reply',
    labelBottom: 'Available',
  },
  {
    value: '4+',
    labelTop: 'Regions',
    labelBottom: 'Served',
  },
];

export default function StatsBar() {
  return (
    <section
      aria-label="Studio metrics"
      className="bg-[#0B0B0D] py-14 text-white lg:py-16"
    >
      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 md:gap-8">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.labelTop + stat.labelBottom}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="flex flex-col"
            >
              <div
                className="text-[clamp(2rem,3.4vw,2.75rem)] font-bold leading-none tracking-[-0.02em] text-white"
                style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
              >
                {stat.value}
              </div>
              <div className="mt-3 text-[11px] font-medium leading-[1.45] tracking-[0.16em] text-neutral-400 uppercase">
                <span className="block">{stat.labelTop}</span>
                <span className="block">{stat.labelBottom}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
