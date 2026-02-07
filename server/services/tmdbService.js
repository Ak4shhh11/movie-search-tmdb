import axios from "axios";

const BASE_URL = "https://api.themoviedb.org/3";

export const getPopularMovies = async (apiKey) => {
  const response = await axios.get(
    `${BASE_URL}/movie/popular?api_key=${apiKey}&language=en-US&page=1`
  );
  return response.data.results;
};
