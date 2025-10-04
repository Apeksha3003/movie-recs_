import { Link } from "react-router-dom";

export default function Header({ favorites, watchlist, user }) {
  return (
    <header>
      <h1>🎬 MovieRecs</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/movies">Movies</Link>
        <Link to="/favorites">
          Favorites {favorites.length > 0 && `(${favorites.length})`}
        </Link>
        <Link to="/watchlist">
          Watchlist {watchlist.length > 0 && `(${watchlist.length})`}
        </Link>
        {user ? (
          <Link to="/profile">Profile</Link>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </nav>
    </header>
  );
}
