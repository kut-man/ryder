import { useAuth0 } from "@auth0/auth0-react";

export default function Profile() {
  const { isAuthenticated, user, logout } = useAuth0();
  const returnTo =
    import.meta.env.VITE_ORIGIN_URI ||
    `${window.location.origin}${import.meta.env.BASE_URL}`;

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <article className="profile-container">
      {user.picture && (
        <img
          className="profile-image"
          src={user.picture}
          alt={user.name ?? "User profile"}
        />
      )}
      <h2>{user.name}</h2>
      <ul>
        <li className="profile-listitem">Name: {user.name}</li>
        <li className="profile-listitem">Nickname: {user.nickname}</li>
        <li className="profile-listitem">Email: {user.email}</li>
      </ul>
      <button
        type="button"
        className="sub-button"
        onClick={() => void logout({ logoutParams: { returnTo } })}
      >
        Sign Out
      </button>
    </article>
  );
}
