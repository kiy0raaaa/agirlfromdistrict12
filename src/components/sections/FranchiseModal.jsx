import { useEffect } from 'react'

export default function FranchiseModal({ franchise, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [onClose])

  const { name, type, note, image, characters } = franchise

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-soot/85 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={name}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-[880px] flex-col gap-5 overflow-y-auto bg-bone p-6 text-soot lg:p-10"
      >
        <div className="flex items-center justify-between">
          <span className="stamp text-ember">Favorite franchise</span>
          <button type="button" onClick={onClose} className="stamp text-onyx-raised hover:text-ember">
            ✕ Back
          </button>
        </div>

        <hr className="border-t-2 border-soot" />

        <div className="flex flex-col gap-6 sm:flex-row">
          {image && (
            <img src={image} alt="" className="h-[240px] w-[180px] shrink-0 object-cover" />
          )}
          <div className="flex flex-col gap-3">
            <span className="stamp text-onyx-raised">{type}</span>
            <h3 className="font-display text-[48px] leading-[48px] font-extrabold uppercase lg:text-[56px] lg:leading-[56px]">
              {name}
            </h3>
            <p className="text-onyx-raised">{note}</p>
          </div>
        </div>

        <span className="stamp mt-2 text-onyx-raised">Favorite characters</span>
        <ul className="divide-y divide-bone-dim border-y border-bone-dim">
          {characters.map((c) => (
            <li
              key={c.name}
              className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-6"
            >
              <span className="heading-m sm:w-[240px] sm:shrink-0">{c.name}</span>
              <span className="text-[13px] leading-5 text-onyx-raised">{c.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}