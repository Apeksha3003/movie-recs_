import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import MovieDetails from "./pages/MovieDetails";
import Favorites from "./pages/Favorites";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Watchlist from "./pages/Watchlist";


function App() {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  const [watchlist, setWatchlist] = useState(() => {
    const saved = localStorage.getItem("watchlist");
    return saved ? JSON.parse(saved) : [];
  });

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Save favorites + watchlist to localStorage
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
  }, [watchlist]);

  // Toggle favorites
  const toggleFavorite = (movie) => {
    setFavorites((prev) =>
      prev.some((fav) => fav.id === movie.id)
        ? prev.filter((fav) => fav.id !== movie.id)
        : [...prev, movie]
    );
  };

  // Toggle watchlist
  const toggleWatchlist = (movie) => {
    setWatchlist((prev) =>
      prev.some((m) => m.id === movie.id)
        ? prev.filter((m) => m.id !== movie.id)
        : [...prev, movie]
    );
  };

  return (
    <Router>
      <Header favorites={favorites} watchlist={watchlist} user={user} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/movies"
          element={<Movies favorites={favorites} watchlist={watchlist} toggleFavorite={toggleFavorite} toggleWatchlist={toggleWatchlist} />}
        />
        <Route
          path="/movies/:id"
          element={<MovieDetails toggleFavorite={toggleFavorite} toggleWatchlist={toggleWatchlist} favorites={favorites} watchlist={watchlist} />}
        />
        <Route
          path="/favorites"
          element={<Favorites favorites={favorites} toggleFavorite={toggleFavorite} />}
        />
        <Route
        path="/watchlist"
        element={<Watchlist watchlist={watchlist} toggleWatchlist={toggleWatchlist} />}/>

        <Route
  path="/profile"
  element={
    <Profile
      user={user}
      setUser={setUser}
      favorites={favorites}
      watchlist={watchlist}
    />
  }
/>

        <Route path="/login" element={<Login setUser={setUser} />} />
      </Routes>
      <Footer />
    </Router>
  );
}


export default App;
