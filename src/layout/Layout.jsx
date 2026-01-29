import { Outlet } from 'react-router-dom';
import Menu from '../components/Menu/Menu';

import './Layout.scss';

export default function Layout() {
  return (
    <div className="layout">
      <main className="layout__content">
        <Outlet />
      </main>

      <Menu />
    </div>
  );
}
