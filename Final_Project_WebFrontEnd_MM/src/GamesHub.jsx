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
    const [ordering, setOrdering] = useState("")
    const [platform, setPlatform] = useState("")
    const [allPlatforms, setAllplatforms] = useState([])
    const Key = "eab0b366d432427d8acfc92c97e5b3f2";
    let pageSize = 40;
    const totalPages = Math.ceil(totalGames / pageSize);

    const blockedTags = ["nsfw", "sexual-content", "nudity", "hentai", "erotic"];
    const BLOCKED_WORDS = /\b(hentai|futa|milf|goon|nsfw|porn|sexy|lewd|waifu|HOT HALLOWEEN|Gooning|Taboo University Book Two|LoveR Kiss Endless Memories - DLC Costume Set)\b/i;
    const limit = new Date();
    limit.setMonth(limit.getMonth() + 1);
    const limitStr = limit.toISOString().slice(0, 10);

    function isApropriate(game) {
        if (game.esrb_rating?.slug === "adults-only") return false;
        if (game.tags?.some((t) => blockedTags.includes(t.slug))) return false;
        return !BLOCKED_WORDS.test(game.name);
    }

    function hasInfo(game) {
        if (search) return true;
        if (game.released && new Date(game.released) > limit) return false;
        if (ordering.includes("rating") && !game.rating) return false;
        if (ordering.includes("released") && !game.released) return false;
        return true;

    }
    async function LoadGames({ page = 1, genre = "", search = "", ordering = "", platform = "" }, type = "games") {


        const params = new URLSearchParams({ key: Key, page: page, page_size: type === "genres" ? 40 : pageSize });
        genre && params.set("genres", genre);
        search && params.set("search", search);
        ordering && params.set("ordering", ordering)
        platform && params.set("parent_platforms", platform);
        if (type === "games") {
            params.set("exclude_additions", true);
            if (!ordering && !search) params.set("ordering", "-added");
        }
        !search && ordering.includes("released") && params.set("dates", `1900-01-01,${limitStr}`);
        !search && (ordering.includes("metacritic") || ordering === "released") && params.set("metacritic", "1,100"); const rep = await fetch(`https://api.rawg.io/api/${type}?${params}`);
        if (!rep.ok) throw new Error("Failed at fetting games Please fix it Marta");
        return rep.json();
    }

    useEffect(() => {
        LoadGames({ page: page, genre: genre, search: search, ordering: ordering, platform: platform })
            .then((data) => { setGames(data.results.filter(isApropriate).filter(hasInfo).slice(0, 20)); setTotalGames(data.count); });
    }, [page, genre, search, ordering, platform]);

    useEffect(() => {
        LoadGames({ page: page, genre: genre, search: search }, "genres").then((g) => { setAllGenres(g.results.filter(isApropriate)) });
    }, []);

    useEffect(() => {
        LoadGames({}, "platforms/lists/parents")
            .then((p) => setAllplatforms(p.results))
            .catch((error) => console.error(error));
    }, []);


    return (
        <div>
            <div className="searchAndFilter">
                <input id="searchbar" type="text" placeholder="Search for a game..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1) }} />
                <div id="GanresFilter">
                    <select onChange={(e) => { setGenre(e.target.value); setPage(1) }}>
                        <option value="">All Genres</option>
                        {Allgenres.map((genre) => (


                            <option key={genre.id} value={genre.slug}>{genre.name}</option>


                        ))}
                    </select>
                </div>

                <select className="filterSelect" value={ordering} onChange={(e) => { setOrdering(e.target.value); setPage(1) }}>
                    <option value="">Sort by</option>
                    <option value="-metacritic">Rating high to low</option>
                    <option value="metacritic">Rating low to high</option>
                    <option value="-released">Newest Release date</option>
                    <option value="released">Oldest Release date</option>
                    <option value="name">Name</option>
                </select>

                <select className="filterSelect" value={platform} onChange={(e) => { setPlatform(e.target.value); setPage(1) }}>
                    <option value="">All platforms</option>
                    {allPlatforms.map((p) => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                    ))}

                </select>


            </div>
            <div className="GamesCards">
                {games.map((game) => (
                    <div key={game.id} className="GameCard">
                        <Link to={`/game/${game.id}`}>
                            <div className='ImageInfo'>
                                <img id="gameImage" src={game.background_image || "https://placehold.co/600x400?text=No+Image"} alt={game.name} />
                                <div className="GameInfo">
                                    <p>⭐ {ordering.includes("metacritic") && game.metacritic
                                        ? `${(game.metacritic / 20).toFixed(1)} / 5`
                                        : game.rating ? `${game.rating.toFixed(1)} / 5` : game.metacritic ? `${(game.metacritic / 20).toFixed(1)} / 5` : "No rating"}</p>
                                    <p>{game.released || "Unknown"}</p>

                                </div>
                            </div>
                            <h2>{game.name}</h2>
                        </Link>
                    </div>
                ))
                }

            </div >



            <div className="pagesPart">
                <button className="page" onClick={() => setPage(page - 1)} disabled={page === 1}>Previous</button>

                <p>Page {page} of {totalPages}</p>
                <button className="page" onClick={() => setPage(page + 1)} disabled={page >= totalPages}>Next</button>
            </div>

        </div >

    );
}
export default GamesHub;