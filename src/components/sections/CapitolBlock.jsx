export default function CapitolBlock({ tag, quote, meta }) {
  return (
    <section className="flex flex-col gap-4 bg-onyx px-6 py-10 lg:flex-row lg:items-center lg:gap-10 lg:px-12">
      <span className="stamp w-fit bg-capitol-gold px-3.5 py-2 text-soot">{tag}</span>
      <p className="font-capitol text-[30px] leading-[38px] text-capitol-gold italic lg:flex-1">
        {quote}
      </p>
      {meta && <span className="stamp text-ash">{meta}</span>}
    </section>
  )
}