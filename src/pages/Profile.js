export default function Profile({ user, favorites, watchlist, setUser }) {
  if (!user) {
    return <p>Please login first!</p>;
  }

  // Recently added (last item from array)
  const lastFavorite = favorites.length > 0 ? favorites[favorites.length - 1] : null;
  const lastWatchlist = watchlist.length > 0 ? watchlist[watchlist.length - 1] : null;

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    window.location.href = "/"; // redirect to home
  };

  return (
    <main className="profile-page">
      <h2>User Profile 👤</h2>
      <div className="profile-card">
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Username:</strong> {user.username}</p>
        <p><strong>Joined:</strong> {user.joined}</p>
      </div>

      <h3>📊 Dashboard Summary</h3>
      <div className="dashboard">
        <p><strong>Total Favorites:</strong> {favorites.length}</p>
        <p><strong>Total Watchlist:</strong> {watchlist.length}</p>
      </div>

      <h3>🆕 Recently Added</h3>
      <div className="recent">
        {lastFavorite ? (
          <p>❤️ Last Favorite: {lastFavorite.title}</p>
        ) : (
          <p>No favorites yet</p>
        )}
        {lastWatchlist ? (
          <p>🎥 Last Watchlist: {lastWatchlist.title}</p>
        ) : (
          <p>No watchlist movies yet</p>
        )}
      </div>

      <button className="logout-btn" onClick={handleLogout}>
        🚪 Logout
      </button>
    </main>
  );
}
