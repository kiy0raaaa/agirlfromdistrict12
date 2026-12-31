import LockIcon from '../ui/LockIcon'

export default function FileFolder({ file, unlocked, onOpen }) {
  const sealed = file.locked && !unlocked
  const declassified = file.locked && unlocked
  const title = declassified ? file.unlockedTitle : file.title
  const meta = sealed ? 'Clearance required' : file.meta

  const tabColor = sealed ? 'bg-ember' : declassified ? 'bg-d1' : 'bg-onyx-raised'
  const bodyStyle = sealed
    ? 'border border-dashed border-ember bg-soot'
    : 'border border-onyx-raised bg-onyx hover:border-bone'

  return (
    <div className="flex flex-col">
      <span className={`stamp w-fit px-4 py-2 text-bone ${tabColor}`}>File {file.id}</span>
      <button
        type="button"
        onClick={onOpen}
        className={`flex items-center gap-6 p-7 text-left ${bodyStyle}`}
      >
        <span className="flex min-w-0 flex-1 flex-col gap-2">
          <span className={`heading-m lg:heading-l ${sealed ? 'text-ash' : ''}`}>{title}</span>
          <span className={sealed ? 'text-ember' : 'text-ash'}>{meta}</span>
        </span>
        {file.locked ? <LockIcon open={unlocked} /> : <span className="stamp">Open →</span>}
      </button>
    </div>
  )
}