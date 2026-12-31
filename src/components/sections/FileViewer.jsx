import Modal from '../ui/Modal'

export default function FileViewer({ file, unlocked, onClose }) {
  const title = file.locked && unlocked ? file.unlockedTitle : file.title

  return (
    <Modal onClose={onClose} label={title} maxWidth="max-w-[760px]">
      <div className="flex items-center justify-between">
        <span className="stamp text-ember">Classified record</span>
        <button type="button" onClick={onClose} className="stamp text-onyx-raised hover:text-ember">
          ✕ Back
        </button>
      </div>

      <hr className="border-t-2 border-soot" />

      <div className="flex flex-col gap-2">
        <span className="stamp text-onyx-raised">File {file.id}</span>
        <h3 className="font-display text-[48px] leading-[48px] font-extrabold uppercase lg:text-[64px] lg:leading-[60px]">
          {title}
        </h3>
        <span className="stamp text-onyx-raised">{file.meta}</span>
      </div>

      <ul className="divide-y divide-bone-dim border-y border-bone-dim">
        {file.items.map((text, i) => (
          <li key={i} className="flex gap-4 py-3">
            <span className="stamp pt-1 text-onyx-raised">{String(i + 1).padStart(2, '0')}</span>
            <span>{text}</span>
          </li>
        ))}
      </ul>
    </Modal>
  )
}