import { Link } from 'react-router-dom'

export default function IndexRow({ no, title, summary, path, bar }) {
  return (
    <Link
      to={path}
      className="flex items-center gap-4 border-b border-onyx-raised py-5 hover:bg-onyx/50 lg:gap-7 lg:py-[22px]"
    >
      <span className={`h-14 w-2 shrink-0 ${bar}`} />
      <span className="heading-m w-10 text-ash lg:heading-l lg:w-20">{no}</span>
      <span className="heading-m flex-1 lg:heading-l lg:w-[560px] lg:flex-none">{title}</span>
      <span className="hidden flex-1 text-ash lg:block">{summary}</span>
      <span className="heading-m text-ember lg:heading-l">→</span>
    </Link>
  )
}