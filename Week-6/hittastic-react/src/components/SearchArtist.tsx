import { useState } from "react";
import type { Song } from "../types/Song";

interface SearchArtistProps {
    setSongs: React.Dispatch<React.SetStateAction<Song[]>>;
}

function SearchArtist({ setSongs }: SearchArtistProps) {

    const [artist, setArtist] = useState("");

    async function search() {

        const response = await fetch(`/api/artist/${artist}`);

        const songs: Song[] = await response.json();

        setSongs(songs);
    }

    return (
        <div>

            <h2>Search Artist</h2>

            <input
                type="text"
                value={artist}
                placeholder="Enter artist"
                onChange={(e) => setArtist(e.target.value)}
            />

            <button onClick={search}>
                Search
            </button>

        </div>
    );
}

export default SearchArtist;