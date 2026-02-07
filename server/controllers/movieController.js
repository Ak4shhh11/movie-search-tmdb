import { getPopularMovies } from "../services/tmdbService.js";

export const fetchPopularMovies = async (req, res) => {
  try {
    const movies = await getPopularMovies(process.env.TMDB_API_KEY);
    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch movies" });
  }
};
