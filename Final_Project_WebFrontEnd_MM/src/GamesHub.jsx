import { useState, useEffect } from 'react';
import './GamesHub.css';
import { Link } from 'react-router-dom';

function GamesHub() {
    const [page, setPage] = useState(1);
    const [games, setGames] = useState([]);
    const [genre, setGenre] = useState("");
    const [search, setSearch] = useState("");
    const [totalGames, setTotalGames] = useState(0);
    const [Allgenres, setAllGenres] = useState([]);

    const Key = "eab0b366d432427d8acfc92c97e5b3f2";
    let pageSize = 20;
    const totalPages = Math.ceil(totalGames / pageSize);

    async function LoadGames({ page = 1, genre = "", search = "" }, type = "games") {


        const params = new URLSearchParams({ key: Key, page: page, page_size: type === "genres" ? 40 : pageSize });
        genre && params.set("genres", genre);
        search && params.set("search", search);


        const rep = await fetch(`https://api.rawg.io/api/${type}?${params}`);
        if (!rep.ok) throw new Error("Failed at fetting games Please fix it Marta");
        return rep.json();
    }

    useEffect(() => {
        LoadGames({ page: page, genre: genre, search: search }).then((data) => { setGames(data.results); setTotalGames(data.count); });
    }, [page, genre, search]);

    useEffect(() => {
        LoadGames({ page: page, genre: genre, search: search }, "genres").then((g) => { setAllGenres(g.results) });
    }, []);


    return (
        <div>
            <div className="searchAndFilter">
                <input id="searchbar" type="text" placeholder="Search for a game..." value={search} onChange={(e) => setSearch(e.target.value)} />
                <div id="GanresFilter">
                    <select onChange={(e) => setGenre(e.target.value)}>
                        <option value="">All Genres</option>
                        {Allgenres.map((genre) => (

                            <div key={genre.id} className="GenreCard">
                                <h1>THis is numberr{genre.games_count}</h1>

                                <option value={genre.slug}>{genre.name}</option>
                            </div>

                        ))}
                    </select>
                </div>

            </div>
            <div className="GamesCards">
                {games.map((game) => (
                    <div key={game.id} className="GameCard">
                        <Link to={`/game/${game.id}`}>
                            <img id="gameImage" src={game.background_image} alt={game.name} />
                            <h2>{game.name}</h2>
                        </Link>
                    </div>
                ))}

            </div>



            <div className="pagesPart">
                <button className="page" onClick={() => setPage(page - 1)} disabled={page === 1}>Previous</button>

                <p>Page {page} of {totalPages}</p>
                <button className="page" onClick={() => setPage(page + 1)} disabled={page >= totalPages}>Next</button>
            </div>

        </div>

    );
}
export default GamesHub;