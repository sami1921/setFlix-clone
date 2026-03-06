import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import { MovieTrailor } from "../pages/movieTrailor";
import MovieDetails from "../pages/MovieDetails";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/movie/:id/trailor" element={<MovieTrailor />} />
      </Routes>
    </BrowserRouter>
  );
}
