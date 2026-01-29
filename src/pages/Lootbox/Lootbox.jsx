import { NavLink } from 'react-router-dom';
import { LootboxItems } from './LootboxItems';
import LootboxCard from '../../components/LootboxCard/LootboxCard';
import EnergyGiftboxImage from '../../assets/shop/energy-giftbox.webp';
import StarIcon from '../../assets/shop/star-icon.svg';

import './Lootbox.scss';

export default function Lootbox() {
  return (
    <div className="lootbox">
      <img
        className="lootbox__logo"
        src={EnergyGiftboxImage}
        width="202"
        height="202"
        alt=""
      />
      <div className="lootbox__header">
        <h1 className="lootbox__title">lucky giftbox</h1>
        <span className="lootbox__type">rarity: epic</span>
        <span className="lootbox__value">1 pcs</span>
      </div>
      <h2 className="lootbox__subtitle">you can get:</h2>
      <ul className="lootbox__list">
        {LootboxItems.map((item) => (
          <LootboxCard key={item.id} item={item} />
        ))}
      </ul>
      <NavLink className={'lootbox__link'} to={'/'}>
        OPEN FOR <img src={StarIcon} width="20" height="20" alt="" />
        50
      </NavLink>
    </div>
  );
}
