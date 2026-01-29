import EnergyGiftboxImage from '../../assets/shop/energy-giftbox.webp';
import DailyBonusIcon from '../../assets/tasks/task-2.webp';
import LootboxIcon from '../../assets/tasks/lootbox.webp';
import CloseIcon from '../../assets/close.svg';

import './Rewards.scss';

export default function Reward({ onClose }) {
  return (
    <div className="overlay">
      <div className="reward">
        <button className="reward__close" onClick={onClose}>
          <img src={CloseIcon} width="12" height="12" alt="" />
        </button>
        <img
          className="reward__image"
          src={EnergyGiftboxImage}
          width="131"
          height="131"
          alt=""
        />
        <h1 className="reward__title title">OPEN 150 ANY GIFTBOXES</h1>
        <p className="reward__description">
          Each giftbox you open brings rewards and gets you closer to even
          bigger prizes!
        </p>
        <div className="reward__block">
          <h2 className="reward__subtitle">reward</h2>
          <ul className="reward__list">
            <li className="reward__item">
              <img src={DailyBonusIcon} width="29" height="29" alt="" />
              <span className="reward__name">+150 energy</span>
            </li>
            <li className="reward__item">
              <img src={LootboxIcon} width="29" height="29" alt="" />
              <span className="reward__name">lootbox</span>
            </li>
          </ul>
        </div>
        <button type="button" className="reward__button reward__button--red">
          lets go
        </button>
        <button type="button" className="reward__button reward__button--dark">
          check
        </button>
      </div>
    </div>
  );
}
