import MovieCard from "../components/MovieCard";

export default function Watchlist({ watchlist, toggleWatchlist }) {
  return (
    <main>
      <h2>Your Watchlist 🎥</h2>
      <div className="movies-grid">
        {watchlist.length > 0 ? (
          watchlist.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isWatchlist={true}
              toggleWatchlist={toggleWatchlist}
              showDetails={false}
            />
          ))
        ) : (
          <p>No movies in your Watchlist yet.</p>
        )}
      </div>
    </main>
  );
}
