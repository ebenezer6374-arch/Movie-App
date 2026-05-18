const API_KEY = "fd1577cf";
const BASE_URL = "https://www.omdbapi.com";

export const searchMovies = async (query) => {
  try {
    const response = await fetch(
      `${BASE_URL}/?apikey=${API_KEY}&s=${query}`
    );

    const data = await response.json();
    console.log(data);

    return data.Search || [];
  } catch (error) {
    console.error("Error fetching movies:", error);
    return [];
  }
};
