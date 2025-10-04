import { Link } from "react-router-dom";
import inceptionPoster from "../assets/Inception.png";
import avengersPoster from "../assets/Avengers.png";
import frozenPoster from "../assets/Frozen.png";
import MovieCard from "../components/MovieCard";

const sampleMovies = [
  { id: 1, title: "Inception", genre: "Sci-Fi", poster: inceptionPoster },
  { id: 2, title: "Avengers", genre: "Action", poster: avengersPoster },
  { id: 3, title: "Frozen", genre: "Animation", poster: frozenPoster }
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <h2>Welcome to MovieRecs</h2>
        <p>Get personalized movie recommendations!</p>
      </section>

      <section className="recommended">
        <h3>Recommended Movies</h3>
        <div className="movie-row">
          {sampleMovies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>

          <div className="movie-card">
            <img src={inceptionPoster} alt="Inception" style={{ width: "100%", borderRadius: "8px" }} />
            <h4>Inception</h4>
            <p>Sci-Fi</p>
            <Link to="/movies/1">Details</Link>
          </div>

          <div className="movie-card">
            <img src={avengersPoster} alt="Avengers" style={{ width: "100%", borderRadius: "8px" }} />
            <h4>Avengers</h4>
            <p>Action</p>
            <Link to="/movies/2">Details</Link>
          </div>

          <div className="movie-card">
            <img src={frozenPoster} alt="Frozen" style={{ width: "100%", borderRadius: "8px" }} />
            <h4>Frozen</h4>
            <p>Animation</p>
            <Link to="/movies/3">Details</Link>
          </div>
      </section>
    </main>
  );
}
