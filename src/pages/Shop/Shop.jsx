import { ShopPopularItems, ShopStarSetItems } from './ShopItems';
import ShopCard from '../../components/ShopCard/ShopCard';

import './Shop.scss';

export default function Shop() {
  return (
    <div className="shop">
      <h1 className="title shop__title">bazar</h1>
      <div className="shop__content">
        <div className="shop__block">
          <h2 className="shop__subtitle">popular</h2>
          <ul className="shop__list">
            {ShopPopularItems.map((item) => (
              <ShopCard key={item.id} item={item} />
            ))}
          </ul>
        </div>
        <div className="shop__block">
          <h2 className="shop__subtitle">star sets</h2>
          <ul className="shop__list">
            {ShopStarSetItems.map((item) => (
              <ShopCard key={item.id} item={item} />
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
