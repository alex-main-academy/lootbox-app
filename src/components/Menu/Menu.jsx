import { NavLink } from 'react-router-dom';
import MenuItems from './MenuItems';

import './Menu.scss';

export default function Menu() {
  return (
    <nav className="menu">
      {MenuItems.map((item) => (
        <NavLink
          key={item.id}
          to={item.path}
          className={({ isActive }) => `menu__link${isActive ? ' active' : ''}`}
        >
          <img src={item.imageUrl} width="34" height="34" alt="" />
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}
