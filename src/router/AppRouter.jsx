import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from '../layout/Layout';
import LootboxLayout from '../lootbox-layout/LootboxLayout';

import Game from '../pages/Game';
import Tasks from '../pages/Tasks/Tasks';
import Leaders from '../pages/Leaders';
import Shop from '../pages/Shop/Shop';
import Presents from '../pages/Presents';
import Friends from '../pages/Friends';
import Lootbox from '../pages/Lootbox/Lootbox';

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="/game" element={<Game />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/leaders" element={<Leaders />} />
          <Route index element={<Shop />} />
          <Route path="/friends" element={<Friends />} />
          <Route path="/presents" element={<Presents />} />
        </Route>
        <Route path="/lootbox" element={<LootboxLayout />}>
          <Route index element={<Lootbox />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
