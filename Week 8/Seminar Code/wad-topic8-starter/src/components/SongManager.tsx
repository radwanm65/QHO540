import { useState, FormEvent } from "react";

interface Song {
    id: number;
    title: string;
    artist: string;
    year: number;
    downloads: number;
    price: number;
    quantity: number;
}

const API_URL = "http://localhost:3000";

export default function SongManager() {
    const [songs, setSongs] = useState<Song[]>([]);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    // Search fields
    const [artist, setArtist] = useState("");
    const [title, setTitle] = useState("");

    // New song fields
    const [newSong, setNewSong] = useState({
        title: "",
        artist: "",
        year: "",
        price: "",
        quantity: ""
    });

    // -----------------------------
    // SEARCH BY ARTIST
    // GET /artist/:artist
    // -----------------------------
    async function searchByArtist() {
        if (!artist.trim()) {
            setMessage("Enter an artist name.");
            return;
        }

        setLoading(true);
        setMessage("");

        try {
            const response = await fetch(
                `${API_URL}/artist/${encodeURIComponent(artist)}`
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Search failed");
            }

            setSongs(data);

            if (data.length === 0) {
                setMessage("No songs found.");
            }
        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "Unable to search for songs."
            );
        } finally {
            setLoading(false);
        }
    }

    // -----------------------------
    // SEARCH BY TITLE
    // GET /title/:title
    // -----------------------------
    async function searchByTitle() {
        if (!title.trim()) {
            setMessage("Enter a song title.");
            return;
        }

        setLoading(true);
        setMessage("");

        try {
            const response = await fetch(
                `${API_URL}/title/${encodeURIComponent(title)}`
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Search failed");
            }

            setSongs(data);

            if (data.length === 0) {
                setMessage("No songs found.");
            }
        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "Unable to search for songs."
            );
        } finally {
            setLoading(false);
        }
    }

    // ---------------------------------------
    // SEARCH BY ARTIST AND TITLE
    // GET /artist/:artist/title/:title
    // ---------------------------------------
    async function searchByArtistAndTitle() {
        if (!artist.trim() || !title.trim()) {
            setMessage("Enter both artist and title.");
            return;
        }

        setLoading(true);
        setMessage("");

        try {
            const response = await fetch(
                `${API_URL}/artist/${encodeURIComponent(
                    artist
                )}/title/${encodeURIComponent(title)}`
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Search failed");
            }

            setSongs(data);

            if (data.length === 0) {
                setMessage("No matching song found.");
            }
        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "Unable to search."
            );
        } finally {
            setLoading(false);
        }
    }

    // -----------------------------
    // BUY SONG
    // POST /song/:id/buy
    // -----------------------------
    async function buySong(id: number) {
        setMessage("");

        try {
            const response = await fetch(
                `${API_URL}/song/${id}/buy`,
                {
                    method: "POST",
                    credentials: "include"
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.error ||
                    "Unable to buy this song."
                );
            }

            if (data.success) {
                setMessage(`Song ${id} purchased successfully.`);

                setSongs(currentSongs =>
                    currentSongs.map(song =>
                        song.id === id
                            ? {
                                  ...song,
                                  quantity: song.quantity - 1
                              }
                            : song
                    )
                );
            }
        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "Purchase failed."
            );
        }
    }

    // -----------------------------
    // ADD SONG
    // POST /song/create
    // -----------------------------
    async function addSong(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setMessage("");

        try {
            const response = await fetch(
                `${API_URL}/song/create`,
                {
                    method: "POST",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        title: newSong.title,
                        artist: newSong.artist,
                        year: Number(newSong.year),
                        price: Number(newSong.price),
                        quantity: Number(newSong.quantity)
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.error ||
                    "Unable to create song."
                );
            }

            setMessage(
                `Song created successfully. New ID: ${data.id}`
            );

            setNewSong({
                title: "",
                artist: "",
                year: "",
                price: "",
                quantity: ""
            });
        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "Unable to add song."
            );
        }
    }

    // -----------------------------
    // DELETE SONG
    // DELETE /songs/:id
    // -----------------------------
    async function deleteSong(id: number) {
        setMessage("");

        try {
            const response = await fetch(
                `${API_URL}/songs/${id}`,
                {
                    method: "DELETE",
                    credentials: "include"
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.error ||
                    data.message ||
                    "Unable to delete song."
                );
            }

            setSongs(currentSongs =>
                currentSongs.filter(song => song.id !== id)
            );

            setMessage(data.message);
        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "Delete failed."
            );
        }
    }

    return (
        <div className="song-manager">

            <header className="song-header">
                <h1>HitTastic! Song Manager</h1>
                <p>
                    Search, purchase, add and delete songs
                </p>
            </header>

            {/* SEARCH SECTION */}
            <section className="search-section">
                <h2>Search Songs</h2>

                <div className="search-inputs">

                    <div className="form-group">
                        <label htmlFor="artist">
                            Artist
                        </label>

                        <input
                            id="artist"
                            type="text"
                            placeholder="e.g. Queen"
                            value={artist}
                            onChange={event =>
                                setArtist(event.target.value)
                            }
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="title">
                            Song Title
                        </label>

                        <input
                            id="title"
                            type="text"
                            placeholder="e.g. Bohemian Rhapsody"
                            value={title}
                            onChange={event =>
                                setTitle(event.target.value)
                            }
                        />
                    </div>

                </div>

                <div className="button-group">

                    <button
                        className="search-button"
                        onClick={searchByArtist}
                    >
                        Search by Artist
                    </button>

                    <button
                        className="search-button"
                        onClick={searchByTitle}
                    >
                        Search by Title
                    </button>

                    <button
                        className="search-button"
                        onClick={searchByArtistAndTitle}
                    >
                        Search Artist + Title
                    </button>

                </div>
            </section>

            {/* ADD SONG SECTION */}
            <section className="add-section">
                <h2>Add a New Song</h2>

                <form onSubmit={addSong}>

                    <div className="add-song-grid">

                        <input
                            type="text"
                            placeholder="Song title"
                            required
                            value={newSong.title}
                            onChange={event =>
                                setNewSong({
                                    ...newSong,
                                    title: event.target.value
                                })
                            }
                        />

                        <input
                            type="text"
                            placeholder="Artist"
                            required
                            value={newSong.artist}
                            onChange={event =>
                                setNewSong({
                                    ...newSong,
                                    artist: event.target.value
                                })
                            }
                        />

                        <input
                            type="number"
                            placeholder="Year"
                            required
                            value={newSong.year}
                            onChange={event =>
                                setNewSong({
                                    ...newSong,
                                    year: event.target.value
                                })
                            }
                        />

                        <input
                            type="number"
                            step="0.01"
                            placeholder="Price"
                            required
                            value={newSong.price}
                            onChange={event =>
                                setNewSong({
                                    ...newSong,
                                    price: event.target.value
                                })
                            }
                        />

                        <input
                            type="number"
                            placeholder="Quantity"
                            required
                            value={newSong.quantity}
                            onChange={event =>
                                setNewSong({
                                    ...newSong,
                                    quantity: event.target.value
                                })
                            }
                        />

                    </div>

                    <button
                        className="add-button"
                        type="submit"
                    >
                        Add Song
                    </button>

                </form>
            </section>

            {/* STATUS MESSAGE */}
            {message && (
                <div className="message">
                    {message}
                </div>
            )}

            {loading && (
                <div className="loading">
                    Loading songs...
                </div>
            )}

            {/* RESULTS */}
            <section className="results-section">
                <h2>Song Results</h2>

                {songs.length === 0 && !loading && (
                    <p className="empty-results">
                        No songs currently displayed.
                    </p>
                )}

                <div className="song-grid">

                    {songs.map(song => (
                        <article
                            className="song-card"
                            key={song.id}
                        >
                            <div className="song-number">
                                #{song.id}
                            </div>

                            <h3>{song.title}</h3>

                            <p className="artist">
                                {song.artist}
                            </p>

                            <div className="song-details">
                                <span>
                                    Year: {song.year}
                                </span>

                                <span>
                                    Downloads: {song.downloads}
                                </span>

                                <span>
                                    Price: £{song.price}
                                </span>

                                <span>
                                    Available: {song.quantity}
                                </span>
                            </div>

                            <div className="card-buttons">

                                <button
                                    className="buy-button"
                                    disabled={song.quantity <= 0}
                                    onClick={() =>
                                        buySong(song.id)
                                    }
                                >
                                    {song.quantity > 0
                                        ? "Buy Song"
                                        : "Sold Out"}
                                </button>

                                <button
                                    className="delete-button"
                                    onClick={() =>
                                        deleteSong(song.id)
                                    }
                                >
                                    Delete
                                </button>

                            </div>
                        </article>
                    ))}

                </div>
            </section>

        </div>
    );
}