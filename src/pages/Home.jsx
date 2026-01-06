import MovieCard from "../components/MovieCard";
import { useState,useEffect } from "react";
import { searchMovies,getPopularMovies } from "../services/api";
import '../css/Home.css'

const Home = () => {

  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const loadPopularMovies = async () => {
      try{
          const popularMovies = await getPopularMovies();
          setMovies(popularMovies);
      }catch(error){
        console.log(error);
        setError("Failed to fetch popular movies");
      }finally{
        setLoading(false);
      }
    }

    loadPopularMovies();
  }, [query]);

  const handleSearch = async (e) => {
    e.preventDefault();

    if(!query.trim()) return 
    if(loading) return 

    setLoading(true)
    try{
      const searchResults = await searchMovies(query);
      setMovies(searchResults); // Update the movies
      setError(null); // Clear previous errors
    }catch(error){
      console.log(error);
      setError("Failed to fetch search results");
    }finally{
      setLoading(false);}

  }
  
  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input type="text" placeholder="Search for movies" 
        value={query}
        onChange={(e) => {setQuery(e.target.value)}} 
        className="search-input"/>
        <button type="submit" className="search-button">Search</button>
      </form>

      {error && <div className="error-message">{error}</div>}

      {loading ? (<div className="loading">Loading...</div>) :
      (<div className="movies-grid">
        {movies.map(movie => (
          <MovieCard  movie={movie} key={movie.id}/>
        ))}
      </div>)}
    </div>
  );
}

export default Home;