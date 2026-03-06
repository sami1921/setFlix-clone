import { MovieCard } from "./MovieCard";

export default function Row({ title, movies }) {
  if (!movies || movies.length === 0) return null;

  return (
    <section className="mb-10">
      <h2 className="text-white text-lg md:text-xl font-semibold mb-3 px-2">
        {title}
      </h2>

      <div className="relative">
        <div className="flex gap-3 overflow-x-scroll scroll-smooth hide-scrollbar px-2">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </section>
  );
}
