import { useState, useEffect } from "react";

function AddMovieModal({
  show,
  onClose,
  onSave,
  initialData = null,
  editMode = false
}) {
  const [form, setForm] = useState({
    title: "",
    year: "",
    genre: "",
    director: "",
    description: "",
    rating: "",
    poster_url: ""
  });

  // When modal opens or initialData changes → fill form for edit
  useEffect(() => {
    if (initialData) {
      setForm({
        title: initialData.title || "",
        year: initialData.year || "",
        genre: initialData.genre || "",
        director: initialData.director || "",
        description: initialData.description || "",
        rating: initialData.rating || "",
        poster_url: initialData.poster_url || ""
      });
    } else {
      setForm({
        title: "",
        year: "",
        genre: "",
        director: "",
        description: "",
        rating: "",
        poster_url: ""
      });
    }
  }, [initialData, show]);

  if (!show) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;

    onSave({
      title: form.title.trim(),
      year: form.year ? Number(form.year) : null,
      genre: form.genre.trim(),
      director: form.director.trim(),
      description: form.description.trim(),
      rating: form.rating ? Number(form.rating) : null,
      poster_url: form.poster_url.trim()
    });
    // onClose is called by parent for edit, but safe here for add mode:
    onClose();
  };

  return (
    <div className="custom-modal-backdrop">
      <div className="custom-modal">
        <div className="custom-modal-header">
          <h5 className="mb-0">{editMode ? "Edit Movie" : "Add Movie"}</h5>
          <button
            className="btn-close btn-close-white"
            onClick={onClose}
          ></button>
        </div>
        <div className="custom-modal-body">
          <form onSubmit={handleSubmit} className="row g-3">
            <div className="col-12">
              <label className="form-label text-light">Title *</label>
              <input
                type="text"
                className="form-control"
                name="title"
                value={form.title}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-6">
              <label className="form-label text-light">Year</label>
              <input
                type="number"
                className="form-control"
                name="year"
                value={form.year}
                onChange={handleChange}
              />
            </div>
            <div className="col-6">
              <label className="form-label text-light">Rating</label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="10"
                className="form-control"
                name="rating"
                value={form.rating}
                onChange={handleChange}
              />
            </div>
            <div className="col-6">
              <label className="form-label text-light">Genre</label>
              <input
                type="text"
                className="form-control"
                name="genre"
                value={form.genre}
                onChange={handleChange}
              />
            </div>
            <div className="col-6">
              <label className="form-label text-light">Director</label>
              <input
                type="text"
                className="form-control"
                name="director"
                value={form.director}
                onChange={handleChange}
              />
            </div>
            <div className="col-12">
              <label className="form-label text-light">Description</label>
              <textarea
                className="form-control"
                rows="3"
                name="description"
                value={form.description}
                onChange={handleChange}
              />
            </div>
            <div className="col-12">
              <label className="form-label text-light">Poster URL</label>
              <input
                type="text"
                className="form-control"
                name="poster_url"
                value={form.poster_url}
                onChange={handleChange}
              />
            </div>

            <div className="col-12 d-flex justify-content-end gap-2 mt-2">
              <button
                type="button"
                className="btn btn-outline-light"
                onClick={onClose}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {editMode ? "Save Changes" : "Add Movie"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddMovieModal;
