import ScoreGauge from '../components/ui/ScoreGauge'
import CapitolBlock from '../components/sections/CapitolBlock'
import { skills, sealedSkill, TOTAL } from '../data/skills'

const cols = 'lg:grid-cols-[380px_330px_170px_1fr]'

export default function Skills() {
  return (
    <>
      <section className="flex flex-col gap-5 px-6 pt-14 pb-10 lg:px-12 lg:pt-[72px] lg:pb-14">
        <span className="stamp text-ember">Session with the Gamemakers · Private evaluation</span>
        <h1 className="font-display text-[80px] leading-[80px] font-extrabold uppercase lg:text-[120px] lg:leading-[110px]">
          Skills
        </h1>
        <p className="max-w-[680px] text-ash">
          Every skill is scored out of {TOTAL}, the way the Gamemakers score a tribute. Numbers
          are converted from the old Abilities Matrix percentages.
        </p>
      </section>

      <section className="px-6 pb-16 lg:px-12 lg:pb-[72px]">
        {/* Header kolom (desktop saja) */}
        <div className={`stamp hidden border-b border-bone-dim pb-3.5 text-ash lg:grid lg:gap-8 ${cols}`}>
          <span>Skill</span>
          <span>Score on a scale of {TOTAL}</span>
          <span>Score</span>
          <span>Gamemakers’ note</span>
        </div>

        {skills.map((s) => (
          <div
            key={s.name}
            className={`grid gap-4 border-b border-onyx-raised py-6 lg:items-center lg:gap-8 ${cols}`}
          >
            <div className="flex flex-col gap-1.5">
              <h3 className="heading-m lg:heading-l">{s.name}</h3>
              <span className="stamp text-ash">{s.tier}</span>
            </div>
            <ScoreGauge score={s.score} total={TOTAL} />
            <div className="flex items-end gap-1">
              <span className="font-display text-[96px] leading-[88px] font-black">{s.score}</span>
              <span className="heading-m pb-2 text-ash">/{TOTAL}</span>
            </div>
            <p className="text-[13px] leading-5 text-bone-dim">{s.note}</p>
          </div>
        ))}

        {/* Skill yang masih sealed */}
        <div className={`grid gap-4 border-b border-onyx-raised py-6 lg:items-center lg:gap-8 ${cols}`}>
          <div className="flex flex-col gap-1.5">
            <h3 className="heading-m text-ash lg:heading-l">{sealedSkill.name}</h3>
            <span className="stamp text-ember">Sealed</span>
          </div>
          <ScoreGauge locked total={TOTAL} />
          <span className="font-display text-[96px] leading-[88px] font-black text-ash">—</span>
          <p className="text-[13px] leading-5 text-ash">{sealedSkill.note}</p>
        </div>
      </section>

      <CapitolBlock
        tag="Gamemaker comment"
        quote="“Highly detail-oriented. Checks her work twice. Then three times.”"
      />
    </>
  )
}