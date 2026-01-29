import GameIcon from '../../assets/menu/game.webp';
import TasksIcon from '../../assets/menu/tasks.webp';
import LeadersIcon from '../../assets/menu/leaders.webp';
import ShopIcon from '../../assets/menu/shop.webp';
import PresentsIcon from '../../assets/menu/presents.webp';
import FriendsIcon from '../../assets/menu/friends.webp';

const MenuItems = [
  { id: 1, label: 'GAME', path: '/game', imageUrl: GameIcon },
  { id: 2, label: 'TASKS', path: '/tasks', imageUrl: TasksIcon },
  { id: 3, label: 'LEADERS', path: '/leaders', imageUrl: LeadersIcon },
  { id: 4, label: 'SHOP', path: '/', imageUrl: ShopIcon },
  { id: 5, label: 'PRESENTS', path: '/presents', imageUrl: PresentsIcon },
  { id: 6, label: 'FRIENDS', path: '/friends', imageUrl: FriendsIcon },
];

export default MenuItems;
