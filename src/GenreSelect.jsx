import { useState } from "react";
import "./App.css";

export default function GenreSelect({ onComplete }) {
  const [selectedGenres, setSelectedGenres] = useState([]);

  const genres = [
    "Action",
    "Comedy",
    "Drama",
    "Horror",
    "Romance",
    "Sci-Fi",
    "Fantasy",
    "Thriller",
    "Animation",
    "Documentary",
    "Adventure",
    "Mystery"
  ];

  const toggleGenre = (genre) => {
    setSelectedGenres((prev) => {
      if (prev.includes(genre)) {
        return prev.filter((g) => g !== genre);
      } else if (prev.length < 3) {
        return [...prev, genre];
      }
      return prev;
    });
  };

  const handleContinue = () => {
    if (selectedGenres.length > 0) {
      onComplete(selectedGenres);
    }
  };

  return (
    <div className="page">
      <div className="genre-container">
        <h1>Pick Your Favorite Genres</h1>
        <p className="genre-subtitle">Select up to 3 genres</p>

        <div className="genres-grid">
          {genres.map((genre) => (
            <button
              key={genre}
              className={`genre-bubble ${selectedGenres.includes(genre) ? "selected" : ""}`}
              onClick={() => toggleGenre(genre)}
            >
              {genre}
            </button>
          ))}
        </div>

        <div className="genre-count">
          Selected: {selectedGenres.length}/3
        </div>

        <button
          className="continue-btn"
          onClick={handleContinue}
          disabled={selectedGenres.length === 0}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
