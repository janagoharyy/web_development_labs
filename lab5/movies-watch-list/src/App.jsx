import { useState } from 'react';
import './App.css';

function App() {
  const [movies, setMovies] = useState([]);
  const [movieName, setMovieName] = useState('');

  function addMovie(e) {
    e.preventDefault();

    if (movieName.trim() === '') return;

    const newMovie = {
      id: Date.now(),
      name: movieName,
      review: '',
      rating: 0
    };

    setMovies([...movies, newMovie]);
    setMovieName('');
  }

  function removeMovie(id) {
    setMovies(movies.filter(movie => movie.id !== id));
  }

  function updateReview(id, review) {
    setMovies(movies.map(movie =>
      movie.id === id ? { ...movie, review } : movie
    ));
  }

  function updateRating(id, rating) {
    setMovies(movies.map(movie =>
      movie.id === id ? { ...movie, rating } : movie
    ));
  }

  return (
    <div className="app">
      <h1>🎬 My Movie Watch List</h1>
      <p className="subtitle">Keep track of your favorite movies!</p>

      <form className="movie-form" onSubmit={addMovie}>
        <input
          type="text"
          placeholder="Enter movie name..."
          value={movieName}
          onChange={(e) => setMovieName(e.target.value)}
        />
        <button type="submit">Add Movie</button>
      </form>

      <h2>My Movies ({movies.length})</h2>

      {movies.length === 0 && (
        <p>No movies yet. Add your first movie!</p>
      )}

      {movies.map(movie => (
        <div className="movie-card" key={movie.id}>
          <h3>{movie.name}</h3>

          <p>Rating:</p>
          <div className="rating">
            {[1, 2, 3, 4, 5].map(star => (
              <span
                key={star}
                onClick={() => updateRating(movie.id, star)}
                style={{ cursor: 'pointer' }}
              >
                {star <= movie.rating ? '⭐' : '☆'}
              </span>
            ))}
          </div>

          <textarea
            placeholder="Write your review..."
            value={movie.review}
            onChange={(e) => updateReview(movie.id, e.target.value)}
          />

          <button
            className="remove-btn"
            onClick={() => removeMovie(movie.id)}
          >
            Remove Movie
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;