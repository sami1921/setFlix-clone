import { Link } from "react-router-dom";

export function MovieCard({ movie }) {
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/300x450?text=No+Image";

  return (
    <Link to={`/movie/${movie.id}`}>
      <div
        className="w-[140px] sm:w-[160px] md:w-[180px] shrink-0 cursor-pointer
                      transform transition duration-300 ease-out
                      hover:scale-110 hover:z-10"
      >
        <img
          src={posterUrl}
          alt={movie.title}
          className="w-full h-[210px] md:h-[250px] object-cover rounded-md shadow-md"
        />
      </div>
    </Link>
  );
}
