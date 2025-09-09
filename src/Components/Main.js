import React, { useEffect, useState } from "react";
import film from "../film.jpg";
import Header from "./Header";
import Movielist from "./Movielist";
import ReactPaginate from "react-paginate";
const API_URL =
  "https://api.themoviedb.org/3/movie/popular?api_key=c82ab0405fb981cfd52454edfc40eb87";

function Main() {
     const [movies, setMovies] = useState([]);
       const [currentPage, setCurrentPage] = useState(0);
  const moviesPerPage = 6; 
useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Erreur API: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        if (!data.results) {
          throw new Error("Données API invalides");
        }
        const formattedMovies = data.results.map((m) => ({
          title: m.original_title || "Untitled",
          description: m.overview || "No description available.",
          posterURL: m.poster_path
            ? `https://image.tmdb.org/t/p/w500${m.poster_path}`
            : film, 
          rating: m.vote_average ? m.vote_average / 2 : 0,
        }));
        setMovies(formattedMovies);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);
   const startIndex = currentPage * moviesPerPage;
  const displayedMovies = movies.slice(startIndex, startIndex + moviesPerPage);
  const pageCount = Math.ceil(movies.length / moviesPerPage);

  const handlePageClick = ({ selected }) => {
    setCurrentPage(selected);
  };

  return (
    <>
    <Header/>
     
   
  <Movielist displayedMovies={displayedMovies} />
    <ReactPaginate
        previousLabel={"← Previous"}
        nextLabel={"Next →"}
        pageCount={pageCount}
        onPageChange={handlePageClick}
        containerClassName={"flex cursor-pointer justify-center py-5 mt-6 space-x-3"}
        pageClassName={"px-3 py-1 border rounded"}
        activeClassName={"bg-orange-500 text-white"}
      />
      
    </>
  );
}

export default Main;
