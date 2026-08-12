import css from "./FriendList.module.css";
function FriendListItem({ avatar, name, isOnline }) {
  const statusClass = isOnline ? css.online : css.offline;
  const statusText = isOnline ? "Online" : "Offline";

  return (
    <div className={css.card}>
      <img src={avatar} alt="Avatar" width="48" className={css.avatar} />
      <p className={css.name}>{name}</p>
      <p className={statusClass}>{statusText}</p>
    </div>
  );
}

export default function FriendList({ friends }) {
  return (
    <ul className={css.friendList}>
      {friends.map((friend) => (
        <li key={friend.id} className={css.item}>
          <FriendListItem
            avatar={friend.avatar}
            name={friend.name}
            isOnline={friend.isOnline}
          />
        </li>
      ))}
    </ul>
  );
}