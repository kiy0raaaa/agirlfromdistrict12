import { NavLink } from 'react-router-dom'
import { navItems } from '../../data/nav'

export default function Nav() {
  return (
    <header className="flex items-end justify-between border-b border-onyx-raised px-12">
      <NavLink to="/" className="flex flex-col gap-1 pt-5 pb-4">
        <span className="font-display text-[36px] leading-[38px] font-bold tracking-[0.02em]">
          KIARA'S FILE
        </span>
        <span className="stamp text-ash">Panem · District 12 · Mining</span>
      </NavLink>

      <nav className="flex gap-7">
        {navItems.map((item) => (
          <NavLink
            key={item.no}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              `flex flex-col gap-3 pb-4 ${isActive ? 'text-bone' : 'text-ash'}`
            }
          >
            {({ isActive }) => (
              <>
                <span className={`h-1.5 w-10 ${isActive ? 'bg-ember' : item.bar}`} />
                <span className="stamp">{item.no}&nbsp;&nbsp;{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}