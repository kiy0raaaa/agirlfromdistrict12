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
      <section className="flex flex-col items-center gap-12 px-6 py-12 lg:flex-row lg:px-12 lg:py-[72px]">
        <div className="flex flex-1 flex-col gap-7">
          <span className="stamp text-ember">Tribute file · Ref KL-2026-Δ09</span>
          <h1 className="font-display text-[120px] leading-[110px] font-black tracking-[-0.01em] lg:text-[200px] lg:leading-[176px]">
            KIARA.
          </h1>
          <h2 className="heading-m">Computer science student. Frontend builder.</h2>
          <p className="max-w-[600px] text-ash">
            Detail-oriented to a fault: I double-check, then triple-check. Right now I build
            small web projects, sharpen my design eye and prepare for life at Universitas
            Gadjah Mada.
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

        <div className="flex w-full justify-center lg:w-auto lg:px-6">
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
        <div className="flex items-end gap-4 border-b border-bone-dim pb-5">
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