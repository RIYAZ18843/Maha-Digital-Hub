export default function ContactHeaderSection() {
  return (
    <section className="pt-12 pb-6 sm:pt-14 sm:pb-8">
      <div className="mx-auto max-w-[1440px] px-5 text-center sm:px-9">
        <h1
          className="text-3xl font-extrabold tracking-[-0.025em] text-[#0A1322] sm:text-5xl"
          style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
        >
          Contact{' '}
          <span className="bg-gradient-to-r from-[#1E5EFF] via-[#3B52F8] to-[#4F46E5] bg-clip-text text-transparent">
            Us
          </span>
        </h1>
      </div>
    </section>
  );
}
