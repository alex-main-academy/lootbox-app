import './LootboxCard.scss';

export default function LootboxCard({ item }) {
  return (
    <li className={`loot-card loot-card--${item.type}`}>
      <img
        className="loot-card__image"
        src={item.imageUrl}
        width="60"
        height="60"
        alt=""
      />
      <h3 className="loot-card__title">
        {item.title[0]}
        <span className="loot-card__title--bottom">{item.title[1]}</span>
      </h3>
      <span className="loot-card__label">{item.value}</span>
    </li>
  );
}
