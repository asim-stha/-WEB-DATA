import { useEffect, useState } from "react";
import axios from "axios";
import MovieCard from "./MovieCard";
import AddMovieModal from "./AddMovieModal";

const API_BASE = "http://localhost:5000/api";

function MovieList() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingMovie, setEditingMovie] = useState(null); // 👈 for edit

  const fetchMovies = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE}/movies`);
      setMovies(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  // ADD
  const handleAddMovie = async (movieData) => {
    try {
      const res = await axios.post(`${API_BASE}/movies`, movieData);
      setMovies((prev) => [res.data, ...prev]);
    } catch (err) {
      console.error(err);
    }
  };

  // DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this movie?")) return;
    try {
      await axios.delete(`${API_BASE}/movies/${id}`);
      setMovies((prev) => prev.filter((m) => m.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // TOGGLE FAV
  const handleToggleFavorite = async (id) => {
    try {
      const res = await axios.put(`${API_BASE}/movies/${id}/favorite`);
      const updated = res.data;
      setMovies((prev) =>
        prev.map((m) => (m.id === updated.id ? updated : m))
      );
    } catch (err) {
      console.error(err);
    }
  };

  // EDIT (PUT)
  const handleEditMovie = async (id, updatedData) => {
    try {
      const res = await axios.put(`${API_BASE}/movies/${id}`, updatedData);
      const updated = res.data;

      setMovies((prev) =>
        prev.map((m) => (m.id === updated.id ? updated : m))
      );
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      {/* Add Movie button at top-right */}
      <div className="d-flex justify-content-end mb-4 px-4">
        <button
          className="btn add-movie-btn"
          onClick={() => setShowAddModal(true)}
        >
          <span className="me-2">＋</span> Add Movie
        </button>
      </div>

      {loading && <p className="text-center text-light">Loading...</p>}

      <div className="row g-4 px-4 pb-5">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="col-12 col-md-6 col-lg-4 d-flex justify-content-center"
          >
            <MovieCard
              movie={movie}
              onDelete={handleDelete}
              onToggleFavorite={handleToggleFavorite}
              onEdit={(m) => setEditingMovie(m)} // 👈 open edit modal
            />
          </div>
        ))}
        {!loading && movies.length === 0 && (
          <p className="text-center text-light">
            No movies yet. Click &quot;Add Movie&quot; to start.
          </p>
        )}
      </div>

      {/* ADD modal */}
      <AddMovieModal
        show={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSave={handleAddMovie}
      />

      {/* EDIT modal – uses same component, but with initialData + editMode */}
      {editingMovie && (
        <AddMovieModal
          show={true}
          onClose={() => setEditingMovie(null)}
          onSave={(data) => {
            handleEditMovie(editingMovie.id, data);
            setEditingMovie(null);
          }}
          initialData={editingMovie}
          editMode={true}
        />
      )}
    </>
  );
}

export default MovieList;
