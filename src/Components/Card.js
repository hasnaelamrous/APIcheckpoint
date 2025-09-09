import React from "react";

function Card({ movie}) {
  return (
    <div className=" border border-gray-300 rounded-md p-4 m-3 sm:m-4 w-full max-w-xs shadow hover:shadow-lg transition-shadow duration-300 flex flex-col justify-between ">
      <img
        src={movie.posterURL}
        alt={movie.title}
        className="w-full h-70 object-cover rounded-md mb-2"
      />
      <h3 className="text-lg font-semibold  mb-2 ">{movie.title}</h3>
      <p className="text-sm text-gray-600 h-16 overflow-hidden">{movie.description}</p>
      <p className="mt-2 font-semibold text-orange-500"> {movie.rating}</p>
     <button
        
        className="cursor-pointer mt-2 w-25 h-10 bg-orange-500 text-white rounded "
      >
        Add
      </button>
    </div>
  );
}

export default Card;

