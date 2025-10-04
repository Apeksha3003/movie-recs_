import MovieCard from "../components/MovieCard";

export default function Favorites({ favorites, toggleFavorite, toggleWatchlist }) {
  return (
    <main>
      <h2>Your Favorites ❤️</h2>
      <div className="movies-grid">
        {favorites.length > 0 ? (
          favorites.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isFavorite={true}
              isWatchlist={false}
              toggleFavorite={toggleFavorite}
              toggleWatchlist={toggleWatchlist}
            />
          ))
        ) : (
          <p>No favorites yet. Add some movies!</p>
        )}
      </div>
    </main>
  );
}
