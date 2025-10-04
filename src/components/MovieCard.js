import { Link } from "react-router-dom";

export default function MovieCard({
  movie,
  isFavorite,
  isWatchlist,
  toggleFavorite,
  toggleWatchlist,
  showDetails = true,
}) {
  return (
    <div className="movie-card">
      {/* Poster */}
      <img
        src={movie.poster}
        alt={movie.title}
        style={{ width: "100%", borderRadius: "8px" }}
      />

      {/* Title + Genre */}
      <h4>{movie.title}</h4>
      <p>{movie.genre}</p>

      {/* Details link */}
      {showDetails && (
        <Link to={`/movies/${movie.id}`} className="details-link">
          Details
        </Link>
      )}

      {/* Buttons below */}
      <div className="card-buttons">
        {toggleFavorite && (
          <button
            className={isFavorite ? "remove-btn" : "like-btn"}
            onClick={() => toggleFavorite(movie)}
          >
            {isFavorite ? "♥ Remove Favorite" : "♡ Add to Favorites"}
          </button>
        )}

        {toggleWatchlist && (
          <button
            className={isWatchlist ? "remove-btn" : "watchlist-btn"}
            onClick={() => toggleWatchlist(movie)}
          >
            {isWatchlist ? "🗑 Remove Watchlist" : "➕ Add to Watchlist"}
          </button>
        )}
      </div>
    </div>
  );
}
