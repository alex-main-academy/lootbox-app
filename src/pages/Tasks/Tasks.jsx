import { useState } from 'react';

import FriendsIcon from '../../assets/tasks/task-1.webp';
import DailyBonusIcon from '../../assets/tasks/task-2.webp';
import BuildTowersIcon from '../../assets/tasks/task-3.webp';
import LootboxIcon from '../../assets/tasks/lootbox.webp';

import './Tasks.scss';
import Reward from '../../dialogs/Reward/Reward';

export default function Tasks() {
  const [isRewardOpen, setIsRewardOpen] = useState(false);

  const openReward = () => {
    setIsRewardOpen(true);
  };

  const closeReward = () => {
    setIsRewardOpen(false);
  };

  return (
    <>
      <div className="tasks">
        <h1 className="title tasks__title">Tasks</h1>
        <h2 className="tasks__subtitle">daily</h2>
        <ul className="tasks__list">
          <li className="tasks__item">
            <div className="tasks__header">
              <img src={FriendsIcon} width="36" height="36" alt="" />
              <h3 className="tasks__name">
                tell your friends about sovga mania
              </h3>
            </div>
            <div className="tasks__content">
              <div className="tasks__mission">
                <img src={DailyBonusIcon} width="21" height="21" alt="" />
                <span className="tasks__submission">+75 energy</span>
              </div>
              <div className="tasks__mission">
                <img src={LootboxIcon} width="21" height="21" alt="" />
                <span className="tasks__submission">lootbox</span>
              </div>
              <button
                className="tasks__button tasks__button--dark tasks__mission--last"
                type="button"
                onClick={openReward}
              >
                LETS GO
              </button>
            </div>
          </li>
          <li className="tasks__item">
            <div className="tasks__header">
              <img src={DailyBonusIcon} width="36" height="36" alt="" />
              <h3 className="tasks__name">DAILY BONUS</h3>
            </div>
            <div className="tasks__content">
              <div className="tasks__mission">
                <img src={DailyBonusIcon} width="21" height="21" alt="" />
                <span className="tasks__submission">+100 energy</span>
              </div>
              <span className="tasks__submission tasks__mission--last">
                REWARD RECEIVED
              </span>
            </div>
          </li>
          <li className="tasks__item tasks__item--done">
            <div className="tasks__header">
              <img src={BuildTowersIcon} width="36" height="36" alt="" />
              <h3 className="tasks__name">build 10 towers</h3>
            </div>
            <div className="tasks__content">
              <div className="tasks__mission">
                <img src={DailyBonusIcon} width="21" height="21" alt="" />
                <span className="tasks__submission">+100 energy</span>
              </div>
              <button
                className="tasks__button tasks__button--light tasks__mission--last"
                type="button"
              >
                claim
              </button>
            </div>
          </li>
        </ul>
      </div>
      {isRewardOpen && <Reward onClose={closeReward} />}
    </>
  );
}
