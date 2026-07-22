import { useState } from "react";
import "./App.css";

import SearchArtist from "./components/SearchArtist";
import SongList from "./components/SongList";

import type { Song } from "./types/Song";

function App() {

    const [songs, setSongs] = useState<Song[]>([]);

    return (

        <div>

            <h1>HitTastic!</h1>

            <SearchArtist setSongs={setSongs} />

            <hr />

            <SongList songs={songs} />

        </div>

    );
}

export default App;