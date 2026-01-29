import { Outlet } from 'react-router-dom';

import './LootboxLayout.scss';

export default function LootboxLayout() {
  return (
    <div className="layout">
      <main className="layout__content">
        <Outlet />
      </main>
    </div>
  );
}
