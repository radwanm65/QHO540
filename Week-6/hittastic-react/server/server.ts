import express from "express";
import ViteExpress from "vite-express";
import db from "./db";

const app = express();

app.use(express.json());

app.get("/api/artist/:artist", (req, res) => {

    const stmt = db.prepare(
        `SELECT songs.title,
                artists.name AS artist
         FROM songs
         JOIN artists
         ON songs.artist = artists.id
         WHERE artists.name LIKE ?`
    );

    const songs = stmt.all("%" + req.params.artist + "%");

    res.json(songs);
});

app.post("/api/buy/:id", (req, res) => {

    const song = db.prepare(
        "SELECT quantity FROM songs WHERE id=?"
    ).get(req.params.id) as any;

    if (!song) {
        res.status(404).json({
            success: false,
            message: "Song not found"
        });
        return;
    }

    if (song.quantity <= 0) {
        res.json({
            success: false,
            message: "Out of stock"
        });
        return;
    }

    db.prepare(
        "UPDATE songs SET quantity = quantity - 1 WHERE id=?"
    ).run(req.params.id);

    res.json({
        success: true,
        quantity: song.quantity - 1
    });

});
app.get("/api/artist/:artist", (req, res) => {

    const stmt = db.prepare(`
        SELECT
            songs.id,
            songs.title,
            artists.name AS artist,
            songs.quantity
        FROM songs
        JOIN artists
        ON songs.artist = artists.id
        WHERE artists.name LIKE ?
    `);

    const songs = stmt.all(`%${req.params.artist}%`);

    res.json(songs);
});

ViteExpress.listen(app, 3000, () =>
    console.log("Server running on http://localhost:3000")
);
