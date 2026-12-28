export default function Skills() {
  return (
    <>
      {/* Header */}
      <section className="flex flex-col gap-5 px-6 pt-14 pb-10 lg:px-12 lg:pt-[72px]">
        <span className="stamp text-ember">
          Skills · {experiences.length} alliances · {achievements.length} victories
        </span>
        <span className="flex col-auto gap-4 items-center">
          <h1 className="font-display text-[80px] leading-[80px] font-extrabold uppercase lg:text-[120px] lg:leading-[110px]">
            Skills
          </h1>
          <p className="max-w-[680px] text-ash text-[13px] leading-5 lg:text-[15px] lg:leading-6">
            Every skill is scored out of 12, the way the Gamemakers score a tribute. Numbers are converted from the old Abilities Matrix percentages.
          </p>
        </span>
      </section>
    </>
  )
}