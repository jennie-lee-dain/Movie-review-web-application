import mysql from 'mysql';
import config from './config.js';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import bodyParser from 'body-parser';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 5000;
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));

app.use(express.static(path.join(__dirname, "client/build")));

// API Routes
// TODO: Implement the following endpoints:

// GET /api/movies - retrieve all movies from database 
app.get('/api/movies', (req, res) => {

  let connection = mysql.createConnection(config);

  let sql = `SELECT id, name, year, quality FROM movies`;
  console.log(sql);
  
  connection.query(sql, (error, results, fields) => {
    if (error) {
      console.error(error.message);
      res.status(500).json({ error: 'Failed to fetch movies' });
    }

    const moviesList = results.map(movie => ({
      movieID: movie.id, 
      movieName: movie.name,
      movieYear: movie.year,
      movieQuality: movie.quality
    }));

    res.json(moviesList);
  });

  connection.end(); 
});


// GET /api/reviews - retrieve all reviews from database
app.get('/api/reviews', (req, res) => {

  const connection = mysql.createConnection(config);

  const sql = `SELECT reviewID, reviewTitle, reviewContent, reviewScore, userID, movieID FROM Review`;
  console.log(sql);

  connection.query(sql, (error, results) => {
    if (error) {
      console.error(error.message);
      return res.status(500).json({ error: 'Failed to fetch reviews data' });
    }

    const reviews = results.map(row => ({
      reviewID: row.reviewID,
      reviewTitle: row.reviewTitle,
      reviewContent: row.reviewContent,
      reviewScore: row.reviewScore,
      userID: row.userID,
      movieID: row.movieID
    }));

    res.json(reviews);
  });

  connection.end();
});


// GET /api/actors - retrieve all actors from database 
app.get('/api/actors', (req, res) => {

  const connection = mysql.createConnection(config);

  const sql = `SELECT id, first_name, last_name, gender FROM actors`;
  console.log(sql);

  connection.query(sql, (error, results) => {
    if (error) {
      console.error(error.message);
      return res.status(500).json({ error: 'Failed to fetch actors' });
    }

    const actors = results.map(actor => ({
      actorID: actor.id,
      firstName: actor.first_name,
      lastName: actor.last_name,
      gender: actor.gender
    }));

    res.json(actors);
  });

  connection.end();
});


// GET /api/directors - retrieve all directors from database
app.get('/api/directors', (req, res) => { 

  const connection = mysql.createConnection(config);

  const sql = `SELECT id, first_name, last_name FROM directors`;
  console.log(sql);

  connection.query(sql, (error, results) => {
    if (error) {
      console.error(error.message);
      return res.status(500).json({ error: 'Failed to fetch directors' });
    }

    const directors = results.map(director => ({
      directorID: director.id,
      firstName: director.first_name,
      lastName: director.last_name
    }));

    res.json(directors);
  });

  connection.end();
});


// GET /api/roles - retrieve all role from database
app.get('/api/roles', (req, res) => {

  const connection = mysql.createConnection(config);

  const sql = `SELECT id, actor_id, movie_id, role FROM roles`;
  console.log(sql);

  connection.query(sql, (error, results) => {
    if (error) {
      console.error(error.message);
      return res.status(500).json({ error: 'Failed to fetch roles' });
    }

    const roles = results.map(role => ({
      roleID: role.id,
      actorID: role.actor_id,
      movieID: role.movie_id,
      role: role.role
    }));

    res.json(roles);
  });

  connection.end();
});


// GET /api/movies_directors - retrieve all movies_directors from database
app.get('/api/movies_directors', (req, res) => {

  const connection = mysql.createConnection(config);

  const sql = `SELECT id, director_id, movie_id FROM movies_directors`;
  console.log(sql);

  connection.query(sql, (error, results) => {
    if (error) {
      console.error(error.message);
      return res.status(500).json({ error: 'Failed to fetch movies_directors data' });
    }

    const mappings = results.map(row => ({
      id: row.id,
      directorID: row.director_id,
      movieID: row.movie_id
    }));

    res.json(mappings);
  });

  connection.end();
});


// GET /api/genres - retrieve all distinct genres from movies_genre
app.get('/api/genres', (req, res) => {
  const connection = mysql.createConnection(config);

  const sql = `SELECT DISTINCT genre FROM movies_genres ORDER BY genre`;
  console.log(sql);

  connection.query(sql, (error, results) => {
    if (error) {
      console.error(error.message);
      return res.status(500).json({ error: 'Failed to fetch genres' });
    }

    const genres = results.map(row => row.genre);
    res.json(genres);
  });

  connection.end();
});


// GET /api/recommendation_comments - retrieve all recommendation comments from the database
app.get('/api/recommendation_comments', (req, res) => {
  const connection = mysql.createConnection(config);

  const sql = `SELECT commentID, commentContent, userID FROM recommendation_comments`;  
  console.log(sql);

  connection.query(sql, (error, results, fields) => {
    if (error) {
      console.error(error.message);
      res.status(500).json({ error: 'Failed to fetch comments' });
    }

    const commentList = results.map(comment => ({
      commentID: comment.commentID, 
      commentContent: comment.commentContent,
      commentUserID: comment.userID,
    }));

    res.json(commentList);
  });

  connection.end(); 
});


// POST /api/reviews - create a new movie review
app.post('/api/reviews', (req, res) => {
  let connection = mysql.createConnection(config);

  let reviewTitle = req.body.reviewTitle;
  let reviewContent = req.body.reviewContent;
  let reviewScore = req.body.reviewScore;
  let userID = req.body.userID;
  let movieID = req.body.movieID;

  let sql = `INSERT INTO Review (reviewTitle, reviewContent, reviewScore, userID, movieID) VALUES (?, ?, ?, ?, ?)`;
  console.log(sql);

  let data = [reviewTitle, reviewContent, reviewScore, userID, movieID];
  console.log(data);

  connection.query(sql, data, (error, results, fields) => {
      if (error) {
        return console.error(error.message);
      }
      let string = JSON.stringify(results);
      res.send({ express: string });
  });
  connection.end();
});


// POST /api/search
app.post('/api/search', (req, res) => {
  const { title, actor, director } = req.body;

  const connection = mysql.createConnection(config);

  let conditions = [];
  let params = [];

  if (title) {
    conditions.push('m.name = ?');
    params.push(title.trim());
  }

  if (actor) {
    conditions.push(`CONCAT(a.first_name, ' ', a.last_name) LIKE ?`);
    params.push(`%${actor.trim()}%`);
  }

  if (director) {
    conditions.push(`CONCAT(d.first_name, ' ', d.last_name) LIKE ?`);
    params.push(`%${director.trim()}%`);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

  const sql = `
    SELECT 
      m.id AS movie_id,
      m.name AS title,
      GROUP_CONCAT(DISTINCT CONCAT(d.first_name, ' ', d.last_name) SEPARATOR ', ') AS directors,
      ROUND(AVG(rw.reviewScore), 1) AS average_rating,
      GROUP_CONCAT(DISTINCT rw.reviewContent SEPARATOR '||') AS reviews
    FROM movies m
    LEFT JOIN roles ro ON m.id = ro.movie_id
    LEFT JOIN actors a ON ro.actor_id = a.id
    LEFT JOIN movies_directors md ON m.id = md.movie_id
    LEFT JOIN directors d ON md.director_id = d.id
    LEFT JOIN Review rw ON m.id = rw.movieID
    ${whereClause}
    GROUP BY m.id
  `;

  console.log('SQL:', sql, 'Params:', params);

  connection.query(sql, params, (error, results) => {
    if (error) {
      console.error('Search query failed:', error.message);
      return res.status(500).json({ error: 'Database error during search' });
    }

    const formattedResults = results.map(row => ({
      title: row.title,
      directors: row.directors || 'N/A',
      average_rating: row.average_rating || 'N/A',
      reviews: row.reviews ? row.reviews.split('||') : [],
    }));

    res.json(formattedResults);
  });

  connection.end();
});


// POST /api/recommendations/genre - get top 5 highest-rated movies in selected genre
app.post('/api/recommendations/genre', (req, res) => {
  const { genre } = req.body;
  console.log('Selected genre:', genre);

  const connection = mysql.createConnection(config);

  const sql = `
    SELECT 
      m.name AS title, 
      GROUP_CONCAT(DISTINCT CONCAT(d.first_name, ' ', d.last_name) SEPARATOR ', ') AS directors,
      AVG(r.reviewScore) AS rating
    FROM movies m
    JOIN movies_genres mg ON m.id = mg.movie_id
    LEFT JOIN movies_directors md ON m.id = md.movie_id
    LEFT JOIN directors d ON md.director_id = d.id
    LEFT JOIN Review r ON m.id = r.movieID
    WHERE mg.genre = ?
    GROUP BY m.id
    ORDER BY rating DESC
    LIMIT 5
  `;
  
  console.log('Executing SQL:', sql);

  connection.query(sql, [genre], (error, results) => {
    if (error) {
      console.error('Query error:', error.message);
      return res.status(500).json({ error: 'Failed to fetch genre recommendations' });
    }

    console.log('Query results:', results);

    const recommendations = results.map(row => ({
      title: row.title,
      director: row.directors,
      average_rating: row.rating
    }));

    res.json(recommendations);
  });

  connection.end();
});


// POST /api/recommendations/movie - get top 5 recommended movies by same director OR actor
app.post('/api/recommendations/movie', (req, res) => {
  const { movieID } = req.body;

  const connection = mysql.createConnection(config);

  // Ensure GROUP_CONCAT limit is sufficient
  connection.query('SET SESSION group_concat_max_len = 10000;', (err) => {
    if (err) {
      console.error('Error setting group_concat_max_len:', err.message);
    }
  });

  const sql = `
    SELECT 
      m.id,
      m.name AS title,
      GROUP_CONCAT(DISTINCT CONCAT(d.first_name, ' ', d.last_name) SEPARATOR ', ') AS directors,
      GROUP_CONCAT(DISTINCT CONCAT(a.first_name, ' ', a.last_name) SEPARATOR ', ') AS actors,
      IFNULL(AVG(r.reviewScore), 0) AS rating
    FROM movies m
    LEFT JOIN movies_directors md ON m.id = md.movie_id
    LEFT JOIN directors d ON md.director_id = d.id
    LEFT JOIN roles ma ON m.id = ma.movie_id
    LEFT JOIN actors a ON ma.actor_id = a.id
    LEFT JOIN Review r ON m.id = r.movieID
    WHERE m.id != ?
      AND (
        md.director_id IN (
          SELECT director_id FROM movies_directors WHERE movie_id = ?
        )
        OR
        ma.actor_id IN (
          SELECT actor_id FROM roles WHERE movie_id = ?
        )
      )
    GROUP BY m.id
    ORDER BY rating DESC
    LIMIT 5;
  `;
 
  console.log('Executing SQL:', sql);

  connection.query(sql, [movieID, movieID, movieID], (error, results) => {
    if (error) {
      console.error(error.message);
      return res.status(500).json({ error: 'Failed to fetch movie-based recommendations' });
    }

    console.log('Query results:', results);

    const recommendations = results.map(row => ({
      title: row.title,
      director: row.directors,
      average_rating: row.rating
    }));

    res.json(recommendations);
  });

  connection.end();
});

// POST /api/recommendation_comments - create a new recommendation comment
app.post('/api/recommendation_comments', (req, res) => {
  let connection = mysql.createConnection(config);

  let commentContent = req.body.commentContent;
  let userID = req.body.userID;

  let sql = `INSERT INTO recommendation_comments (commentContent, userID) VALUES (?, ?)`;
  console.log(sql);

  let data = [commentContent, userID];
  console.log(data);

  connection.query(sql, data, (error, results, fields) => {
      if (error) {
        return console.error(error.message);
      }
      let string = JSON.stringify(results);
      res.send({ express: string });
  });
  connection.end();
});

app.listen(port, () => console.log(`Listening on port ${port}`)); //for the dev version
