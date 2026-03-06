import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { fetchFail, fetchStart } from "../features/MovieSlice";
import { tmdb } from "../api/axios";
import Navbar from "../components/Navbar";

export function MovieTrailor() {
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

  const trailer = movie?.videos?.results?.find((v) => v.type === "Trailer");

  if (!movie) {
    return (
      <div className="bg-black text-white min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen text-white">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 pt-32">
        <button
          onClick={() => navigate(-1)}
          className="mb-4 bg-gray-700 px-4 py-2 rounded hover:bg-gray-600"
        >
          ← Back
        </button>

        {trailer ? (
          <iframe
            className="w-full aspect-video rounded-lg"
            src={`https://www.youtube.com/embed/${trailer.key}`}
            title="Movie Trailer"
            allowFullScreen
          />
        ) : (
          <p className="text-gray-400">No trailer available.</p>
        )}
      </div>
    </div>
  );
}
