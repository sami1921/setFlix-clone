import { useSelector, useDispatch } from "react-redux";
import { closeModal } from "../features/ui/uiSlice";
export default function MovieModal() {
  const dispatch = useDispatch();
  const { movieOpen, selectedMovie } = useSelector((state) => state.ui);
  if (!movieOpen || !selectedMovie) return null;
  return (
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center">
      {" "}
      <div className="bg-gray-900 p-6 rounded-lg w-[500px] text-white">
        {" "}
        <button onClick={() => dispatch(closeModal())}>Close</button>{" "}
        <h1 className="text-2xl mt-4">{selectedMovie.title}</h1>{" "}
        <p className="mt-2">{selectedMovie.overview}</p>{" "}
      </div>{" "}
    </div>
  );
}
