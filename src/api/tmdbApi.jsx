import axios from "axios";

const API_KEY = "8dbd52a71b2dbe0a66248e1615b29e9d"; 
const BASE_URL = "https://api.themoviedb.org/3";

const tmdbApi = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
});

export default tmdbApi;
