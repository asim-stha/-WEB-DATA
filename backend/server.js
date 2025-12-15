const express = require("express");
const cors = require("cors");//for access
const mysql = require("mysql");//for database

const app = express();

app.use(cors());
app.use(express.json());

// connecting my database
const db = mysql.createConnection({
  host: "localhost",
  user: "root",         
  password: "",         
  database: "movie_friend" //database created from phpmyadmin
});

db.connect((err) => {
  if (err) {
    console.error(" MySQL connection failed:", err);
  } else {
    console.log("Connected to MySQL (movie_friend),let's gooooooooooooooooooooooooooooooooooooooooooooo");
  }
});

//movie from server
app.get("/api/movies", (req, res) => {
  const sql = "SELECT * FROM movies ORDER BY created_at DESC";
  db.query(sql, (err, rows) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Server error" });
    }
    res.json(rows); // always array
  });
});

//add movie to server
app.post("/api/movies", (req, res) => {
  const {
    title,
    year,
    genre,
    director,
    description,
    rating,
    poster_url
  } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({ message: "Title is required" });
  }

  const sql = `
    INSERT INTO movies 
      (title, year, genre, director, description, rating, poster_url)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      title.trim(),
      year || null,
      genre || null,
      director || null,
      description || null,
      rating || null,
      poster_url || null
    ],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: "Insert error" });
      }

      const newMovie = {
        id: result.insertId,
        title,
        year,
        genre,
        director,
        description,
        rating,
        poster_url,
        is_favorite: 0
      };

      res.status(201).json(newMovie);
    }
  );
});


app.put("/api/movies/:id/favorite", (req, res) => {
  const id = req.params.id;

  const sql = "UPDATE movies SET is_favorite = NOT is_favorite WHERE id = ?";
  db.query(sql, [id], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Update error" });
    }

    db.query("SELECT * FROM movies WHERE id = ?", [id], (err2, rows) => {
      if (err2) {
        console.error(err2);
        return res.status(500).json({ message: "Select error" });
      }
      if (!rows.length) {
        return res.status(404).json({ message: "Movie not found" });
      }
      res.json(rows[0]);
    });
  });
});


app.delete("/api/movies/:id", (req, res) => {
  const id = req.params.id;

  const sql = "DELETE FROM movies WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Delete error" });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Movie not found" });
    }
    res.json({ message: "Movie deleted" });
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Backend running at http://localhost:${PORT}`);
});


app.put("/api/movies/:id", (req, res) => {
  const id = req.params.id;
  const {
    title,
    year,
    genre,
    director,
    description,
    rating,
    poster_url
  } = req.body;

  const sql = `
    UPDATE movies
    SET title = ?, year = ?, genre = ?, director = ?, description = ?, rating = ?, poster_url = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [
      title.trim(),
      year || null,
      genre || null,
      director || null,
      description || null,
      rating || null,
      poster_url || null,
      id
    ],
    (err) => {
      if (err) return res.status(500).json({ message: "Update error" });

    
      db.query("SELECT * FROM movies WHERE id = ?", [id], (err2, rows) => {
        if (err2) return res.status(500).json({ message: "Select error" });
        res.json(rows[0]);
      });
    }
  );
});
