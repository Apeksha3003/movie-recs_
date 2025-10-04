import { useState } from "react";
import MovieCard from "../components/MovieCard";
import inceptionPoster from "../assets/Inception.png";
import avengersPoster from "../assets/Avengers.png";
import frozenPoster from "../assets/Frozen.png";

const allMovies = [
  { id: 1, title: "Inception", genre: "Sci-Fi", poster: inceptionPoster },
  { id: 2, title: "Avengers", genre: "Action", poster: avengersPoster },
  { id: 3, title: "Frozen", genre: "Animation", poster: frozenPoster }
];

export default function Movies({ favorites, watchlist, toggleFavorite, toggleWatchlist }) {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  // Filter movies based on selected genre
  let filteredMovies =
    filter === "All"
      ? allMovies
      : allMovies.filter((movie) => movie.genre === filter);

  // Apply search filter (case-insensitive)
  filteredMovies = filteredMovies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  // Reset both filters
  const resetFilters = () => {
    setFilter("All");
    setSearch("");
  };

  return (
    <main className="movies-layout">
      <aside className="sidebar">
        <h3>Filters</h3>
        <ul>
          <li onClick={() => setFilter("All")}>All</li>
          <li onClick={() => setFilter("Action")}>Action</li>
          <li onClick={() => setFilter("Sci-Fi")}>Sci-Fi</li>
          <li onClick={() => setFilter("Animation")}>Animation</li>
        </ul>
        <button className="reset-btn" onClick={resetFilters}>
          Reset Filters
        </button>
      </aside>

      <section className="movies-grid">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search movies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isFavorite={favorites.some((fav) => fav.id === movie.id)}
              isWatchlist={watchlist.some((m) => m.id === movie.id)}
              toggleFavorite={toggleFavorite}
              toggleWatchlist={toggleWatchlist}
            />
          ))
        ) : (
          <p>No movies found for {filter}.</p>
        )}
      </section>
    </main>
  );
}
