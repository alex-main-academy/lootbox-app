import { NavLink } from 'react-router-dom';

import './ShopCard.scss';

export default function ShopCard({ item }) {
  return (
    <NavLink to={'/lootbox'} className={'link'}>
      <li className="card">
        <img
          className="card__image"
          src={item.imageUrl}
          width="120"
          height="120"
          alt=""
        />
        <h3 className="card__title">{item.title}</h3>
        <span className="card__value">{item.value}</span>
        <button type="button" className="card__button">
          {item.buttonIcon && (
            <img src={item.buttonIcon} width="20" height="20" alt="" />
          )}
          {item.label}
        </button>
      </li>
    </NavLink>
  );
}
