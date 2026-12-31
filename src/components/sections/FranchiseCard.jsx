export default function FranchiseCard({ franchise, onOpen }) {
  const { name, type, image } = franchise

  return (
    <button
      type="button"
      onClick={onOpen}
      className="group relative block aspect-[3/4] w-full overflow-hidden border border-onyx-raised bg-onyx text-left transition-colors hover:border-ember focus-visible:border-ember focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember"
    >
      {image ? (
        <img
          src={image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover grayscale transition-[filter] duration-200 group-hover:grayscale-0 group-focus-visible:grayscale-0 max-lg:grayscale-0"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center font-display text-[160px] leading-none font-black text-onyx-raised">
          {name.replace('TODO ', '').charAt(0)}
        </div>
      )}

      <span className="stamp absolute top-0 left-0 max-w-full bg-soot text-left px-2.5 py-1.5 text-[10px]! leading-[14px]! tracking-[0.08em]! text-bone">{type}</span>

      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-soot px-3 py-3 sm:px-4 sm:py-4">
        <span className="font-display text-[22px] leading-6 sm:text-[26px] sm:leading-7 font-bold uppercase">{name}</span>
        <span className="stamp hidden shrink-0 pb-1 text-ember sm:inline opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 max-lg:opacity-100">
          Open →
        </span>
      </span>
    </button>
  )
}