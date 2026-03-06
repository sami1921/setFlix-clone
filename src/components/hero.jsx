import { useNavigate } from "react-router-dom";

export default function Hero({ movie }) {
  const navigate = useNavigate();

  return (
    <div className="relative w-full h-[70vh] text-white">
      <img
        src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
        className="w-full h-full object-cover brightness-75"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>

      <div className="absolute bottom-20 left-10 max-w-xl">
        <h1 className="text-4xl font-bold mb-4">{movie.title}</h1>

        <p className="text-gray-300 line-clamp-3 mb-6"></p>

        <div className="flex gap-4">
          <button
            onClick={() => navigate(`/movie/${movie.id}`)}
            className="bg-white text-black px-6 py-2 rounded-md font-semibold buttonn"
          >
            Watch Now
          </button>

          <button
            onClick={() => navigate(`/movie/${movie.id}`)}
            className="bg-gray-500/60 px-6 py-2 rounded-md font-semibold buttonn"
          >
            More Info
          </button>
        </div>
      </div>
    </div>
  );
}
