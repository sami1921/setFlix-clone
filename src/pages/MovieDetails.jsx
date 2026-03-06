import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchFail, fetchStart } from "../features/MovieSlice";
import { tmdb } from "../api/axios";
import Navbar from "../components/Navbar";
import Row from "../components/row";

export default function MovieDetails() {
  const { movies } = useSelector((state) => state.movie || {});
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const loadMovie = async () => {
      try {
        dispatch(fetchStart());
        const res = await tmdb.get(`movie/${id}`, {
          params: { append_to_response: "videos" },
        });
        setMovie(res.data);
      } catch (err) {
        dispatch(fetchFail(err.message));
      }
    };
    loadMovie();
  }, [id, dispatch]);

  if (!movie) {
    return (
      <div className="bg-black text-white min-h-screen flex items-center justify-center font-inter">
        Loading...
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen text-white font-inter">
      <Navbar />

      <section className="relative h-[85vh] w-full">
        <img
          src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

        <div className="relative z-10 h-full flex flex-col justify-end popular">
          <div className="pl-16 pr-6 lg:pl-24 lg:pr-10 pb-28 max-w-[900px]">
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
              {movie.title}
            </h1>

            <div className="flex items-center gap-4 text-sm text-gray-300 mt-3">
              <span className="text-green-400 font-medium">
                {Math.round(movie.vote_average * 10)}% Match
              </span>
              <span>{movie.release_date?.slice(0, 4)}</span>
              <span>{movie.runtime} min</span>
            </div>

            <p className="text-gray-200 text-sm md:text-base leading-relaxed mt-5">
              {movie.overview}
            </p>

            <div className="flex gap-4 mt-7">
              <Link to={`/movie/${movie.id}/trailor`}>
                <button className="buttonn bg-white text-black px-7 py-2.5 rounded font-semibold hover:bg-gray-200 transition">
                  ▶ Play
                </button>
              </Link>

              <button
                onClick={() => navigate(-1)}
                className="bg-gray-700/80 px-7 py-2.5 rounded font-semibold hover:bg-gray-600 transition buttonn"
              >
                back
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="h-7" />

      <section className="border-t border-white/10">
        <div className="pl-16 pr-6 lg:pl-24 lg:pr-10 pt-16 pb-20 max-w-[900px]">
          <h2 className="text-lg font-semibold mb-6">About {movie.title}</h2>

          <ul className="text-gray-300 space-y-3 text-sm">
            <li>
              <span className="text-gray-400">Release date:</span>{" "}
              {movie.release_date}
            </li>
            <li>
              <span className="text-gray-400">Runtime:</span> {movie.runtime}{" "}
              min
            </li>
            <li>
              <span className="text-gray-400">Rating:</span>{" "}
              {movie.vote_average} / 10
            </li>
            <li>
              <span className="text-gray-400">Genres:</span>{" "}
              {movie.genres.map((g) => g.name).join(", ")}
            </li>
          </ul>
        </div>
      </section>

      <div className="h-7" />

      <section className="border-t border-white/10">
        <div className="pl-10 lg:pl-24 pt-20 pb-28 space-y-20">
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
      </section>
    </div>
  );
}
