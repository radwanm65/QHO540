import type { Song } from "../types/Song";

interface SongListProps {
    songs: Song[];
}

function SongList({ songs }: SongListProps) {

    return (

        <div>

            <h2>Search Results</h2>

            {
                songs.length === 0 ?

                    <p>No songs found.</p>

                :

                    songs.map((song, index) => (

                        <div key={index}>

                            <h3>{song.title}</h3>

                            <p>{song.artist}</p>

                            <hr />

                        </div>

                    ))
            }

        </div>

    );
}

export default SongList;