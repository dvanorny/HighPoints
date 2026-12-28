import { Link, NavLink } from 'react-router-dom';
import { Map, MountainSnow, Users } from 'lucide-react';

const Header = () => (
  <header className="bg-white">
    <div className="page-width flex h-[72px] items-center justify-between">
      <Link to="/" className="flex items-center gap-2.5 text-[19px] font-bold tracking-tight text-pine sm:text-[22px]">
        <MountainSnow size={38} strokeWidth={2.2} aria-hidden />
        High Point Adventures
      </Link>
      <nav className="flex h-full items-stretch gap-6 sm:gap-9" aria-label="Main">
        <NavLink to="/" end className="nav-link">
          <Map size={18} aria-hidden /> Map
        </NavLink>
        <NavLink to="/about" className="nav-link">
          <Users size={18} aria-hidden /> About
        </NavLink>
      </nav>
    </div>
  </header>
);

export default Header;
