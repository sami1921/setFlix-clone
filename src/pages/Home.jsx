import { useEffect } from "react";
import { tmdb } from "../api/axios";
import { useDispatch, useSelector } from "react-redux";
import { fetchFail, fetchStart, fetchSuccess } from "../features/MovieSlice";
import Navbar from "../components/Navbar";
import Row from "../components/row";
import Hero from "../components/hero";
export default function Home() {
  const dispatch = useDispatch();
  const { movies, loading, error } = useSelector((state) => state.movie || {});
  console.log(
    "STATE MOVIE:",
    useSelector((state) => state.movie)
  );

  useEffect(() => {
    const loadMovies = async () => {
      try {
        dispatch(fetchStart());
        const popular = await tmdb.get("movie/popular");
        const topRated = await tmdb.get("movie/top_rated");
        const upcoming = await tmdb.get("movie/upcoming");
        const nowPlaying = await tmdb.get("movie/now_playing");
        dispatch(
          fetchSuccess({
            popular: popular.data.results,
            topRated: topRated.data.results,
            upcoming: upcoming.data.results,
            nowPlaying: nowPlaying.data.results,
          })
        );
        console.log("TMDB RESPONSE:", popular.data);
      } catch (err) {
        dispatch(fetchFail(err.message));
      }
    };
    loadMovies();
  }, [dispatch]);
  console.log(movies);

  if (loading) {
    return <div className="text-white text-center pt-20">Loading...</div>;
  }

  if (error) {
    return <div className="text-red-500 text-center pt-20">Error: {error}</div>;
  }

  return (
    <div className="bg-black min-h-screen overflow-x-hidden ">
      <Navbar />

      {movies?.popular?.length > 0 && <Hero movie={movies.popular[0]} />}

      <main className="relative z-10 -mt-32 px-4 md:px-10 popular">
        <div id="popular">
          <Row title="Popular on Netflix" movies={movies.popular} />
        </div>

        <div id="top-rated">
          <Row title="Top Rated" movies={movies.topRated} />
        </div>

        <div id="upcoming">
          <Row title="Upcoming" movies={movies.upcoming} />
        </div>

        <div id="now-playing">
          <Row title="Now Playing" movies={movies.nowPlaying} />
        </div>
      </main>
    </div>
  );
}
