import ContactForm from '../components/sections/ContactForm'
import ParachuteIllustration from '../components/ui/ParachuteIllustration'
import { channels } from '../data/contact'

export default function Parachute() {
  return (
    <>
      <section className="flex flex-col gap-5 px-6 pt-14 pb-10 lg:px-12 lg:pt-[72px] lg:pb-14">
        <span className="stamp text-ember">Sponsor gifts · Channel status: open</span>
        <h1 className="font-display text-[80px] leading-[80px] font-extrabold uppercase lg:text-[120px] lg:leading-[110px]">
          Send a Parachute
        </h1>
        <p className="max-w-[680px] text-ash">
          In the arena, sponsors send gifts by parachute. Send yours: a question, a collab idea,
          or just a hello. It lands in my inbox.
        </p>
      </section>

      <section className="grid gap-12 px-6 pb-20 lg:grid-cols-[1fr_520px] lg:gap-16 lg:px-12">
        <ContactForm />

        <aside className="flex flex-col gap-8">
          <div className="flex flex-col items-center gap-4 bg-onyx p-8">
            <ParachuteIllustration />
            <span className="stamp text-ash">Silver parachute · Sponsor gift</span>
          </div>

          <ul>
            {channels.map((c) => (
              <li
                key={c.label}
                className="flex items-center justify-between gap-4 border-b border-onyx-raised py-[18px]"
              >
                <span className="stamp text-ash">{c.label}</span>
                <a
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="hover:text-ember"
                >
                  {c.value}
                </a>
              </li>
            ))}
          </ul>

          <p className="stamp flex items-center gap-2 text-ash">
            <span className="size-2 bg-ember" />
            Signal remains active
          </p>
        </aside>
      </section>
    </>
  )
}