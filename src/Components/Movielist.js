
import Card from "./Card";

     function Movielist({ displayedMovies }) {
  
  return (
    <>
    <div className="container mx-auto px-2 py-8">
         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 justify-items-center">
        {displayedMovies.length > 0 ? (
          displayedMovies.map((movie, index) => (
            <Card key={index} movie={movie} />
          ))
        ) : (
          <p>Chargement...</p>
        )}
  </div>
  </div>
    </>
  );
}

export default Movielist;
     
     
 