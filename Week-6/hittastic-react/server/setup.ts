import Database from "better-sqlite3";

const db = new Database("wadsongs.db");

// Enable foreign key support
db.pragma("foreign_keys = ON");

// Drop existing tables
db.exec(`
DROP TABLE IF EXISTS songs;
DROP TABLE IF EXISTS artists;
`);

// Create tables
db.exec(`
CREATE TABLE artists (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    genre TEXT,
    country TEXT
);

CREATE TABLE songs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    artist INTEGER NOT NULL,
    yearReleased INTEGER,
    album TEXT,
    duration INTEGER,
    FOREIGN KEY (artist) REFERENCES artists(id)
);
`);

console.log("Tables created.");

// Insert artists
const insertArtist = db.prepare(`
INSERT INTO artists (name, genre, country)
VALUES (?, ?, ?)
`);

const artists = [
    ["Queen", "Rock", "United Kingdom"],
    ["ABBA", "Pop", "Sweden"],
    ["Coldplay", "Alternative Rock", "United Kingdom"],
    ["Ed Sheeran", "Pop", "United Kingdom"],
    ["Adele", "Pop", "United Kingdom"],
    ["Imagine Dragons", "Rock", "United States"],
    ["Taylor Swift", "Pop", "United States"],
    ["The Beatles", "Rock", "United Kingdom"],
    ["Bruno Mars", "Pop", "United States"],
    ["Maroon 5", "Pop Rock", "United States"]
];

for (const artist of artists) {
    insertArtist.run(...artist);
}

console.log("Artists inserted.");

// Insert songs
const insertSong = db.prepare(`
INSERT INTO songs
(title, artist, yearReleased, album, duration)
VALUES (?, ?, ?, ?, ?)
`);

const songs = [
    ["Bohemian Rhapsody", 1, 1975, "A Night at the Opera", 355],
    ["We Will Rock You", 1, 1977, "News of the World", 122],
    ["Another One Bites the Dust", 1, 1980, "The Game", 215],
    ["Don't Stop Me Now", 1, 1979, "Jazz", 210],

    ["Dancing Queen", 2, 1976, "Arrival", 231],
    ["Mamma Mia", 2, 1975, "ABBA", 215],
    ["Waterloo", 2, 1974, "Waterloo", 174],

    ["Yellow", 3, 2000, "Parachutes", 269],
    ["Fix You", 3, 2005, "X&Y", 295],
    ["Paradise", 3, 2011, "Mylo Xyloto", 278],

    ["Shape of You", 4, 2017, "Divide", 233],
    ["Perfect", 4, 2017, "Divide", 263],
    ["Photograph", 4, 2014, "Multiply", 258],

    ["Hello", 5, 2015, "25", 295],
    ["Rolling in the Deep", 5, 2010, "21", 228],
    ["Someone Like You", 5, 2011, "21", 285],

    ["Radioactive", 6, 2012, "Night Visions", 186],
    ["Believer", 6, 2017, "Evolve", 204],
    ["Thunder", 6, 2017, "Evolve", 187],

    ["Love Story", 7, 2008, "Fearless", 236],
    ["Blank Space", 7, 2014, "1989", 231],
    ["Shake It Off", 7, 2014, "1989", 219],

    ["Hey Jude", 8, 1968, "Single", 431],
    ["Let It Be", 8, 1970, "Let It Be", 243],
    ["Yesterday", 8, 1965, "Help!", 125],

    ["Just the Way You Are", 9, 2010, "Doo-Wops & Hooligans", 220],
    ["Grenade", 9, 2010, "Doo-Wops & Hooligans", 223],
    ["Uptown Funk", 9, 2014, "Uptown Special", 270],

    ["Sugar", 10, 2015, "V", 235],
    ["Girls Like You", 10, 2017, "Red Pill Blues", 235],
    ["Memories", 10, 2019, "Jordi", 189]
];

for (const song of songs) {
    insertSong.run(...song);
}

console.log("Songs inserted.");

const artistCount = db.prepare("SELECT COUNT(*) AS count FROM artists").get() as { count: number };
const songCount = db.prepare("SELECT COUNT(*) AS count FROM songs").get() as { count: number };

console.log(`Database successfully created.`);
console.log(`${artistCount.count} artists added.`);
console.log(`${songCount.count} songs added.`);

db.close();