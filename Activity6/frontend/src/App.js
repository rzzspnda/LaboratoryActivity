import { useEffect, useState, useCallback } from 'react';

const API_URL = 'http://localhost:3001';

function App() {
  const [movies, setMovies] = useState([]);
  const [title, setTitle] = useState('');
  const [image, setImage] = useState(null);

  const fetchMovies = async () => {
    const res = await fetch(`${API_URL}/movies`);
    const data = await res.json();
    setMovies(data);
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const addMovie = async () => {
    if (!title || !image) {
      alert('Please enter title and select image');
      return;
    }

    const formData = new FormData();
    formData.append('title', title);
    formData.append('image', image);

    await fetch(`${API_URL}/movies`, {
      method: 'POST',
      body: formData,
    });

    setTitle('');
    setImage(null);
    fetchMovies();
  };

  const getAverage = useCallback(async (movieId) => {
    const res = await fetch(`${API_URL}/reviews/average/${movieId}`);
    return await res.json();
  }, []);

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Movie Review</h1>

    
      <div style={styles.addMovieBar}>
        <input
          style={styles.titleInput}
          placeholder="Movie title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label style={styles.fileBubble}>
          Image
          <input
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => setImage(e.target.files[0])}
          />
        </label>

        <button style={styles.addButton} onClick={addMovie}>
          + Add
        </button>
      </div>

    
      <div style={styles.grid}>
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            getAverage={getAverage}
            refresh={fetchMovies}
          />
        ))}
      </div>
    </div>
  );
}

function MovieCard({ movie, getAverage, refresh }) {
  const [avg, setAvg] = useState(null);
  const [rating, setRating] = useState('');
  const [comment, setComment] = useState('');

  useEffect(() => {
    getAverage(movie.id).then(setAvg);
  }, [movie.id, getAverage]);

  const submitReview = async () => {
    if (!rating) {
      alert('Please enter rating');
      return;
    }

    await fetch(`${API_URL}/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        rating: Number(rating),
        comment,
        movie: movie.id,
      }),
    });

    setRating('');
    setComment('');
    refresh();
    getAverage(movie.id).then(setAvg);
  };

  return (
    <div style={styles.movieCard}>
      <img
        src={`http://localhost:3001${movie.imageUrl}`}
        alt={movie.title}
        style={styles.image}
      />
      <h4>{movie.title}</h4>
      <p style={styles.avg}>⭐ {avg ? Number(avg).toFixed(1) : 'N/A'}</p>

      <input
        style={styles.smallInput}
        placeholder="Rating"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
      />
      <input
        style={styles.smallInput}
        placeholder="Comment"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />

      <button style={styles.smallButton} onClick={submitReview}>
        Review
      </button>
    </div>
  );
}


const styles = {
  page: {
    height: '100vh',
    width: '100vw',
    backgroundImage: 'url("/film-bg.jpg")',
    backgroundSize: 'cover',       
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    backgroundColor: '#000',
    padding: 20,
    overflow: 'hidden',
  },
  title: {
    textAlign: 'center',
    color: '#fff',
    fontSize: 32,
    marginBottom: 20,
    textShadow: '0 3px 10px rgba(0,0,0,0.8)',
  },
  addMovieBar: {
    maxWidth: 900,
    margin: '0 auto 30px',
    padding: '10px 16px',
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    borderRadius: 999,
    background: 'rgba(255,255,255,0.25)',
    backdropFilter: 'blur(10px)',
  },
  titleInput: {
    flex: 1,
    padding: '8px 14px',
    borderRadius: 999,
    border: 'none',
  },
  fileBubble: {
    padding: '8px 14px',
    borderRadius: 999,
    background: 'rgba(255,255,255,0.35)',
    cursor: 'pointer',
    fontSize: 13,
  },
  addButton: {
    padding: '8px 16px',
    borderRadius: 999,
    border: 'none',
    background: '#111',
    color: '#fff',
    cursor: 'pointer',
  },
  grid: {
    maxWidth: 1100,
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: 22,
  },
  movieCard: {
    padding: 14,
    borderRadius: 18,
    background: 'rgba(255,255,255,0.25)',
    backdropFilter: 'blur(10px)',
    textAlign: 'center',
    color: '#fff',
  },
  image: {
    width: '100%',
    height: 230,
    objectFit: 'cover',
    borderRadius: 12,
  },
  avg: {
    marginBottom: 6,
    fontWeight: 'bold',
  },
  smallInput: {
    width: '100%',
    padding: 7,
    marginBottom: 6,
    borderRadius: 6,
    border: 'none',
    fontSize: 13,
  },
  smallButton: {
    width: '100%',
    padding: 7,
    borderRadius: 6,
    border: 'none',
    background: '#111',
    color: '#fff',
    fontSize: 13,
    cursor: 'pointer',
  },
};

export default App;
