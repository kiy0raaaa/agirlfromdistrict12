import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'
import ReapingSlip from '../components/sections/ReapingSlip'
import CapitolBlock from '../components/sections/CapitolBlock'
import IndexRow from '../components/sections/IndexRow'
import { indexRows } from '../data/home'
import profile from '../assets/images/profile.jpg'

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="flex flex-col gap-10 px-6 pt-10 pb-12 xl:flex-row xl:items-center xl:gap-12 xl:px-12 xl:py-[72px]">
        <div className="flex min-w-0 flex-1 flex-col gap-[18px] lg:gap-7">
          <span className="stamp text-ember">Tribute file · Ref KL-2026-Δ09</span>
          <h1 className="font-display text-[clamp(56px,21.5vw,120px)] leading-[0.92] font-black tracking-[-0.01em] lg:text-[160px] lg:leading-[176px]">
            WELCOME, SPONSOR.
          </h1>
          <h2 className="heading-m">Computer science student. Future Frontend Developer.</h2>
          <p className="max-w-[600px] text-[13px] leading-5 text-ash lg:text-[15px] lg:leading-[25px]">
            Studying at Universitas Gadjah Mada. Outside class, I build web projects, tweak layouts until they feel right, and keep learning by doing.
          </p>
          <div className="flex flex-col gap-4 pt-2 sm:flex-row">
            <Button as={Link} to="/arena-record" className="text-center">
              Open the Arena Record →
            </Button>
            <Button as={Link} to="/parachute" variant="secondary" className="text-center">
              Send a Parachute
            </Button>
          </div>
        </div>

        <div className="flex w-full justify-center px-1 xl:w-auto xl:px-6">
          <ReapingSlip photo={profile} />
        </div>
      </section>

      {/* Capitol */}
      <CapitolBlock
        tag="Live from the Capitol"
        quote="“Still learning. Still building.”"
        meta="Current focus · New skills · Personal projects"
      />

      {/* Index */}
      <section className="px-6 py-14 lg:px-12">
        <div className="flex flex-col gap-2 border-b border-bone-dim pb-5 sm:flex-row sm:items-end sm:gap-4">
          <span className="stamp text-ember">Files</span>
          <h2 className="heading-l">Pick a file</h2>
        </div>
        {indexRows.map((row) => (
          <IndexRow key={row.no} {...row} />
        ))}
      </section>
    </>
  )
}