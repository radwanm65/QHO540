import { useState } from "react";
import "./App.css";

function App() {

    const [artist, setArtist] = useState("");
    const [results, setResults] = useState<any[]>([]);

    async function searchArtist() {

        const response = await fetch(`/api/artist/${artist}`);
        const data = await response.json();
        setResults(data);
    }
    return (
        <div>
            <h1>HitTastic!</h1>
            <input
                type="text"
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
            />
            <button onClick={searchArtist}>
                Search
            </button>
            <hr />
            {
                results.map((song, index) => (
                   <div key={index}>
                       <h3>{song.title}</h3>
                        <p>{song.artist}</p>
                    </div>
                ))
            }
        </div>
    );
}

export default App;
