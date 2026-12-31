import CapitolBlock from '../components/sections/CapitolBlock'
import Interests from '../components/sections/Interests'
import { bulletins, interests } from '../data/offduty'

export default function OffDuty() {
  return (
    <>
      <section className="flex flex-col gap-5 px-6 pt-14 pb-10 lg:px-12 lg:pt-[72px] lg:pb-14">
        <span className="stamp text-ember">VICTOR’S DOWNTIME · PERSONAL LOG</span>
        <h1 className="font-display text-[clamp(56px,20vw,80px)] leading-none font-extrabold uppercase lg:text-[120px] lg:leading-[110px]">
          Off-duty
        </h1>
        <p className="max-w-[680px] text-ash">
          What is on my plate right now, and what I love when I am off the clock.
        </p>
      </section>

      <CapitolBlock
        tag="On air"
        quote="“Still learning. Still building.”"
        meta="Current mood"
      />

      <section className="px-6 pt-6 pb-16 lg:px-12 lg:pb-[72px]">
        {bulletins.map((b) => (
          <article
            key={b.no}
            className="flex gap-6 border-b border-onyx-raised py-10 lg:gap-10"
          >
            <span className={`w-2 shrink-0 self-stretch ${b.bar}`} />
            <div className="flex flex-1 flex-col gap-6 lg:flex-row lg:gap-10">
              <div className="flex flex-col gap-2 lg:w-[300px] lg:shrink-0">
                <span className="stamp text-ember">Bulletin {b.no}</span>
                <h2 className="heading-m lg:heading-l">{b.title}</h2>
              </div>
              <ul className="grid flex-1 gap-x-10 gap-y-[18px] sm:grid-cols-2">
                {b.items.map((item, i) => (
                  <li key={item} className="flex items-start gap-3.5">
                    <span className="stamp pt-1 text-ash">{String(i + 1).padStart(2, '0')}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}

        <Interests data={interests} />
      </section>
    </>
  )
}