import { slipFields } from '../../data/home'

export default function ReapingSlip({ photo }) {
  return (
    <div className="relative flex w-full max-w-[440px] rotate-2 flex-col gap-[18px] bg-bone p-8 text-soot">
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <span className="stamp">Office of the Reaping</span>
          <span className="stamp text-onyx-raised">District 12 · Mining</span>
        </div>
        <span className="stamp text-ember">Nº 0001</span>
      </div>

      <hr className="border-t-2 border-soot" />

      <span className="stamp text-onyx-raised">Tribute</span>
      <p className="font-display text-[96px] leading-[88px] font-extrabold lg:text-[80px] lg:leading-[70px]">
        KIARA AISHA PUTRI
      </p>

      <div className="flex items-start gap-5">
        <dl className="flex flex-1 flex-col gap-3.5">
          {slipFields.map((f) => (
            <div key={f.label} className="flex flex-col gap-0.5">
              <dt className="stamp text-onyx-raised">{f.label}</dt>
              <dd className="heading-m">{f.value}</dd>
            </div>
          ))}
        </dl>

        {photo ? (
          <img src={photo} alt="Kiara" className="h-[210px] w-[162px] object-cover" />
        ) : (
          <div className="stamp flex h-[90px] w-[132px] items-center justify-center bg-onyx text-ash">
            Photo
          </div>
        )}
      </div>

      <hr className="border-t border-onyx-raised" />

      <span className="stamp text-onyx-raised">Special trait</span>
      <p className="text-[13px] leading-5">
        Quick to adapt to new spaces, easy to talk to, and careful with the details. Once I want something, I go all in.
      </p>

      <div className="flex items-center gap-1.5">
        <span className="stamp mr-2 text-onyx-raised">Energy</span>
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} className={`h-[22px] w-3 ${i < 11 ? 'bg-soot' : 'bg-bone-dim'}`} />
        ))}
        <span className="stamp ml-2">11/12</span>
      </div>

      <span className="heading-m absolute top-[420px] left-[240px] rotate-[8deg] border-[3px] border-ember px-3.5 py-1.5 text-ember max-lg:left-[200px]">
        Active
      </span>
    </div>
  )
}