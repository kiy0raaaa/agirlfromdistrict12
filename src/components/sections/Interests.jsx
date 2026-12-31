import { useState } from 'react'
import FranchiseCard from './FranchiseCard'
import FranchiseModal from './FranchiseModal'

function Block({ label, title, children }) {
  return (
    <div className="flex flex-col gap-6 border-t border-onyx-raised py-10 lg:flex-row lg:gap-10">
      <div className="flex flex-col gap-2 lg:w-[300px] lg:shrink-0">
        <span className="stamp text-ember">{label}</span>
        <h3 className="heading-m">{title}</h3>
      </div>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  )
}

export default function Interests({ data }) {
  const [active, setActive] = useState(null)

  return (
    <article className="flex gap-6 border-b border-onyx-raised py-10 lg:gap-10">
      <span className={`w-2 shrink-0 self-stretch ${data.bar}`} />

      <div className="min-w-0 flex-1">
        {/* Header + uraian */}
        <div className="flex flex-col gap-6 pb-10 lg:flex-row lg:gap-10">
          <div className="flex flex-col gap-2 lg:w-[300px] lg:shrink-0">
            <span className="stamp text-ember">Bulletin {data.no}</span>
            <h2 className="heading-m lg:heading-l">Interests</h2>
          </div>
          <p className="max-w-[720px] flex-1">{data.intro}</p>
        </div>

        {/* Favorite franchise: kartu */}
        <Block label="Current" title="Obsessions">
          <ul className="grid grid-cols-[repeat(auto-fill,220px)] gap-6 max-sm:grid-cols-2">
            {data.franchises.map((f) => (
              <li key={f.name}>
                <FranchiseCard franchise={f} onOpen={() => setActive(f)} />
              </li>
            ))}
          </ul>
        </Block>

        {/* Songs */}
        <Block label="On repeat" title="Songs">
          <ol className="divide-y divide-onyx-raised border-y border-onyx-raised">
            {data.songs.map((s, i) => (
              <li key={`${s.title}-${i}`} className="flex items-baseline gap-4 py-3">
                <span className="stamp w-8 text-ash">{String(i + 1).padStart(2, '0')}</span>
                <span className="flex-1">{s.title}</span>
                <span className="stamp text-ash">{s.artist}</span>
              </li>
            ))}
          </ol>
        </Block>

        {/* Artists */}
        <Block label="Listening to" title="Artists">
          <ul className="flex flex-wrap gap-3">
            {data.artists.map((a) => (
              <li key={a} className="stamp border border-ash px-4 py-2.5">
                {a}
              </li>
            ))}
          </ul>
        </Block>

        {/* Other things */}
        <Block label="Also" title="Other things I like">
          <ul className="flex flex-wrap gap-3">
            {data.others.map((o) => (
              <li key={o} className="stamp border border-ash px-4 py-2.5">
                {o}
              </li>
            ))}
          </ul>
        </Block>
      </div>

      {active && <FranchiseModal franchise={active} onClose={() => setActive(null)} />}
    </article>
  )
}