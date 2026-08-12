import ViteExpress from 'vite-express';

import express from "express";
import session from "express-session";
import Database from "better-sqlite3";
import SqliteStoreFactory from "better-sqlite3-session-store";

const app = express();
const PORT = 3000;

// Create SQLite database connection
const db = new Database("sessions.db");

// Create the SQLite session-store class
const SqliteStore = SqliteStoreFactory(session);

// Initialise Express session
app.use(
    session({
        store: new SqliteStore({
            client: db,
            expired: {
                clear: true,
                intervalMs: 900000 // 15 minutes
            }
        }),

        secret: process.env.SESSION_SECRET || "development-secret",

        resave: false,

        saveUninitialized: false,

        cookie: {
            maxAge: 1000 * 60 * 60, // 1 hour
            httpOnly: true,
            secure: false
        }
    })
);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const waddb = new Database("wadsongs.db");
// Login Routes

// Login Route
app.post("/login", (req, res) => {
    const { username, password } = req.body;
    console.log(`Login attempt for username: ${username}`);

    // Prepare SQL statement
    const stmt = waddb.prepare(`
        SELECT id, username
        FROM ht_users
        WHERE username = ? AND password = ?
    `);

    // Execute the prepared statement
    const user = stmt.get(username, password) as
        | { id: number; username: string }
        | undefined;

    // Check whether a matching user was found
    if (user) {

        // Store user information in the session
        req.session.userId = user.id;
        req.session.username = user.username;
        console.log(`User ${user.username} logged in successfully.`);

        return res.json({
            message: "Login successful",
            username: user.username
        });
    }

    // No matching user
    return res.status(401).json({
        message: "Invalid username or password"
    });
});

// Logout route
app.post('/logout', (req, res) => {
    req.session.destroy(() => {
        res.json({loggedout: true});
    });
});

// 'GET' login route - useful for clients to obtain currently logged in user
app.get('/login', (req, res) => {
    res.json({username: req.session.username || null} );
});

// Search by artist
app.get('/artist/:artist', (req, res) => {
    try {
        const stmt = waddb.prepare('SELECT * FROM wadsongs WHERE artist=?');
        const results = stmt.all(req.params.artist);
        res.json(results);
    } catch(error) {
        res.status(500).json({error: error});
    }
});

// Search by title
app.get('/title/:title', (req, res) => {
    try {
        const stmt = waddb.prepare('SELECT * FROM wadsongs WHERE title=?');
        const results = stmt.all(req.params.title);
        res.json(results);
    } catch(error) {
        res.status(500).json({error: error});
    }
});

// Search by title and artist
app.get('/artist/:artist/title/:title', (req, res) => {
    try {
        const stmt = waddb.prepare('SELECT * FROM wadsongs WHERE title=? AND artist=?');
        const results = stmt.all(req.params.title, req.params.artist);
        res.json(results);
    } catch(error) {
        res.status(500).json({error: error});
    }
});

// Buy a song with a given ID
app.post('/song/:id/buy', (req, res) => {
    try {
        const stmt = waddb.prepare('UPDATE wadsongs SET quantity=quantity-1 WHERE id=?');
        const info = stmt.run(req.params.id);
        const didUpdate = info.changes == 1;
        res.status(didUpdate ? 200 : 404).json({success: didUpdate, id: req.params.id});
    } catch(error) {
        res.status(500).json({error: error});
    }
});

// Delete a song with a given ID
app.delete('/song/:id', (req, res) => {
    try {
        const stmt = waddb.prepare('DELETE FROM wadsongs WHERE id=?');
        const info = stmt.run(req.params.id);
        const didDelete = info.changes == 1;
        res.status(didDelete ? 200 : 404).json({success: didDelete});
    } catch(error) {
        res.status(500).json({error: error});
    }
});

// Middleware to check if user is logged in for POST and DELETE requests
app.use( (req, res, next) => {
    if(["POST", "DELETE"].indexOf(req.method) == -1) {
        next();
    } else {
        if(req.session.username) { 
            next();
        } else {
            res.status(401).json({error: "You're not logged in. Go away!"});
        }
    }
});


// Add a song
app.post('/song/create', (req, res) => {
    try {
        const stmt = waddb.prepare('INSERT INTO wadsongs(title,artist,year,downloads,price,quantity) VALUES(?,?,?,0,?,?)');
        const info = stmt.run(req.body.title, req.body.artist, req.body.year, req.body.price, req.body.quantity);
        res.json({id: info.lastInsertRowid});
    } catch(error) {
        res.status(500).json({error: error});
    }
});

// Delete Song
app.delete("/songs/:id", (req, res) => {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
        return res.status(400).json({
            message: "Invalid song ID"
        });
    }

    const stmt = waddb.prepare(`
        DELETE FROM wadsongs
        WHERE id = ?
    `);

    const result = stmt.run(id);

    if (result.changes === 0) {
        return res.status(404).json({
            message: "Song not found"
        });
    }

    res.json({
        message: "Song deleted successfully",
        id: id
    });
});


ViteExpress.listen(app, PORT, () => { 
    console.log(`Server running on port ${PORT}.`);
});