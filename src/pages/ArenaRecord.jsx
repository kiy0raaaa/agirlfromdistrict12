import { experiences, achievements } from '../data/records'

const tierStyle = {
  gold: 'border-capitol-gold text-capitol-gold',
  silver: 'border-bone-dim text-bone-dim',
  other: 'border-bone text-bone',
}

export default function ArenaRecord() {
  return (
    <>
      {/* Header */}
      <section className="flex flex-col gap-5 px-6 pt-14 pb-10 lg:px-12 lg:pt-[72px]">
        <span className="stamp text-ember">
          Arena record · {experiences.length} alliances · {achievements.length} victories
        </span>
        <span className="flex col-auto gap-20 items-center">
          <h1 className="font-display text-[80px] leading-[80px] font-extrabold uppercase lg:text-[120px] lg:leading-[110px]">
            Arena Record
          </h1>
          <p className="max-w-[680px] text-ash text-[13px] leading-5 lg:text-[15px] lg:leading-6">
            Where I have served and what I have won. Experience and achievements are filed
            separately. 
          </p>
        </span>
        <nav className="stamp flex gap-6 pt-2">
          <a href="#alliances" className="border-b border-bone pb-1">Alliances ↓</a>
          <a href="#victories" className="border-b border-bone pb-1">Victories ↓</a>
        </nav>
      </section>

      {/* ALLIANCES = experience */}
      <section id="alliances" className="px-6 pb-16 lg:px-12">
        <div className="flex items-end gap-4 border-b border-bone-dim pb-5">
          <span className="stamp text-ember">Experience</span>
          <h2 className="heading-l">Alliances</h2>
        </div>

        {experiences.map((e) => (
          <article
            key={e.id}
            className="grid gap-4 border-b border-onyx-raised py-8 lg:grid-cols-[160px_1fr_auto] lg:gap-10"
          >
            <div className="flex flex-col gap-1">
              <span className="heading-m text-ash">{e.period}</span>
              <span className="stamp text-ember">{e.kind}</span>
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="heading-l">{e.org}</h3>
              <span className="stamp text-ash">{e.role}</span>
              <p className="max-w-[720px] text-ash">{e.desc}</p>
            </div>
            <span className="stamp h-fit w-fit border border-bone-dim px-4 py-2 text-bone-dim">
              {e.status}
            </span>
          </article>
        ))}
      </section>

      {/* VICTORIES = achievements */}
      <section id="victories" className="px-6 pb-20 lg:px-12">
        <div className="flex items-end gap-4 border-b border-bone-dim pb-5">
          <span className="stamp text-ember">Achievements</span>
          <h2 className="heading-l">Victories</h2>
        </div>

        {achievements.map((a, i) => (
          <article
            key={a.id}
            className="grid gap-4 border-b border-onyx-raised py-10 lg:grid-cols-[200px_1fr_auto] lg:gap-10"
          >
            <div className="flex flex-col gap-1">
              <span className="stamp text-ash">Competition</span>
              <span className="font-display text-[96px] leading-[88px] font-extrabold">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="heading-m text-ash">{a.year}</span>
            </div>
            <div className="flex flex-col gap-3">
              <span className="stamp text-ember">{a.event}</span>
              <h3 className="heading-l">{a.title}</h3>
              <p className="max-w-[720px] text-ash">{a.desc}</p>
            </div>
            <span
              className={`heading-m h-fit w-fit border-[3px] px-5 py-2.5 ${tierStyle[a.tier] ?? tierStyle.other}`}
            >
              {a.award}
            </span>
          </article>
        ))}
      </section>
    </>
  )
}