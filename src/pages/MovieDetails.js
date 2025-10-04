import { useParams, Link } from "react-router-dom";
import inceptionPoster from "../assets/Inception.png";
import avengersPoster from "../assets/Avengers.png";
import frozenPoster from "../assets/Frozen.png";

const allMovies = [
  {
    id: 1,
    title: "Inception",
    genre: "Sci-Fi",
    poster: inceptionPoster,
    description: "A thief who steals corporate secrets through dream-sharing technology is given the chance to erase his criminal past."
  },
  {
    id: 2,
    title: "Avengers",
    genre: "Action",
    poster: avengersPoster,
    description: "Earth's mightiest heroes must come together to stop an alien invasion and save humanity."
  },
  {
    id: 3,
    title: "Frozen",
    genre: "Animation",
    poster: frozenPoster,
    description: "A princess sets off on an adventure with her sister to save their kingdom from eternal winter."
  }
];

export default function MovieDetails({ favorites, watchlist, toggleFavorite, toggleWatchlist }) {
  const { id } = useParams();
  const movie = allMovies.find((m) => m.id === parseInt(id));

  if (!movie) {
    return <p>Movie not found!</p>;
  }

  const isFavorite = favorites.some((fav) => fav.id === movie.id);
  const isWatchlist = watchlist.some((m) => m.id === movie.id);

  return (
    <main className="movie-details">
      <h2>{movie.title}</h2>
      <img
        src={movie.poster}
        alt={movie.title}
        style={{ width: "250px", borderRadius: "8px" }}
      />
      <p><strong>Genre:</strong> {movie.genre}</p>
      <p>{movie.description}</p>

      <div className="details-buttons">
        <button
          className={isFavorite ? "remove-btn" : "like-btn"}
          onClick={() => toggleFavorite(movie)}
        >
          {isFavorite ? "♥ Remove Favorite" : "♡ Add to Favorites"}
        </button>

        <button
          className={isWatchlist ? "remove-btn" : "watchlist-btn"}
          onClick={() => toggleWatchlist(movie)}
        >
          {isWatchlist ? "🗑 Remove Watchlist" : "➕ Add to Watchlist"}
        </button>
      </div>

      <br />
      <Link to="/movies">← Back to Movies</Link>
    </main>
  );
}
