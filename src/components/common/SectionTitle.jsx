function SectionTitle({
  title,
  subtitle,
}) {
  return (
    <div className="text-center mb-16">

      <p className="text-[#F4A300] font-semibold uppercase tracking-widest">
        {subtitle}
      </p>

      <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mt-3">
        {title}
      </h2>

    </div>
  );
}

export default SectionTitle;