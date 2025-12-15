function MovieCard({ movie, onDelete, onToggleFavorite, onEdit }) {
  const poster =
    movie.poster_url ||
    "https://via.placeholder.com/400x600.png?text=No+Image";

  const isFav = !!movie.is_favorite;

  return (
    <div className="movie-card">
      <div className="movie-card-image-wrapper">
        <img src={poster} alt={movie.title} className="movie-card-image" />

        {movie.rating && (
          <div className="rating-badge">
            <span className="rating-icon">★</span> {movie.rating}
          </div>
        )}

        <button
          className={`favorite-btn ${isFav ? "favorite-btn-active" : ""}`}
          onClick={() => onToggleFavorite(movie.id)}
          title="Toggle favourite"
        >
          {isFav ? "♥" : "♡"}
        </button>
      </div>

      <div className="movie-card-body">
        <div className="d-flex justify-content-between align-items-center mb-1">
          <h5 className="movie-title mb-0">{movie.title}</h5>
          {movie.year && (
            <span className="movie-year text-muted">{movie.year}</span>
          )}
        </div>

        {movie.description && (
          <p className="movie-description mb-2">
            {movie.description.length > 120
              ? movie.description.slice(0, 120) + "..."
              : movie.description}
          </p>
        )}

        <div className="d-flex flex-wrap align-items-center gap-2">
          {movie.genre && (
            <span className="badge movie-badge-genre">{movie.genre}</span>
          )}
          {movie.director && (
            <span className="movie-director text-muted">
              {movie.director}
            </span>
          )}
        </div>

        {/* 👇 BOTH buttons here: Edit + Delete */}
        <div className="d-flex justify-content-between mt-3">
          <button
            className="btn btn-sm btn-outline-light btn-edit"
            onClick={() => onEdit(movie)}
          >
            Edit
          </button>

          <button
            className="btn btn-sm btn-outline-light btn-delete"
            onClick={() => onDelete(movie.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
