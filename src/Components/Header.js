  function Header() {
  return (
    <>
      <div className="header sticky top-0 z-50 bg-orange-200 font-bold flex items-center justify-end px-10  py-4">
  
  <nav className="hidden md:flex space-x-10 mr-4">
    <ul className="flex space-x-10">
      <li><a href="">Popular</a></li>
      <li><a href="">Theatre</a></li>
      <li><a href="">Kids</a></li>
      <li><a href="">Drama</a></li>
      <li><a href="">Comedie</a></li>
    </ul>
  </nav>

  <form>
    <div className="search-btn flex items-center space-x-2">
      <input
        type="text"
        placeholder="enter movie name"
        className="inputText font-light border w-40 h-10 rounded px-2 py-1"
      />
      <button className="cursor-pointer w-25 h-10 bg-orange-500 text-white rounded ">
        Search
      </button>
    </div>
  </form>
</div>

    </>
  );
}


export default Header;