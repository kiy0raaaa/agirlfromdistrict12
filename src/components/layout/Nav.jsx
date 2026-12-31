import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { navItems } from '../../data/nav'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header
      onKeyDown={(e) => e.key === 'Escape' && close()}
      className="border-b border-onyx-raised px-6 xl:flex xl:items-end xl:justify-between xl:px-12"
    >
      <div className="flex items-center justify-between pt-[18px] pb-4 xl:pt-5">
        <NavLink to="/" onClick={close} className="flex flex-col gap-1">
          <span className="font-display text-[36px] leading-[38px] font-bold tracking-[0.02em]">
            KIARA'S FILE
          </span>
          <span className="stamp hidden text-ash xl:block">Panem · District 12 · Mining</span>
        </NavLink>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="main-nav"
          className="stamp border border-bone px-3.5 py-2.5 xl:hidden"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      <nav id="main-nav" className={`${open ? 'flex' : 'hidden'} flex-col pb-3 xl:flex xl:flex-row xl:gap-7 xl:pb-0`}>
        {navItems.map((item) => (
          <NavLink
            key={item.no}
            to={item.path}
            end={item.path === '/'}
            onClick={close}
            className={({ isActive }) =>
              `flex items-center gap-4 border-t border-onyx-raised py-3.5 xl:flex-col xl:items-start xl:gap-3 xl:border-0 xl:pt-0 xl:pb-4 ${isActive ? 'text-bone' : 'text-ash'}`
            }
          >
            {({ isActive }) => (
              <>
                <span className={`h-6 w-1.5 xl:h-1.5 xl:w-10 ${isActive ? 'bg-ember' : item.bar}`} />
                <span className="stamp">{item.no}&nbsp;&nbsp;{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}