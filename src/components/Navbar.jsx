const Navbar = ({ showForm, setShowForm }) => {

  return (
     <nav className="bg-linear-to-r from-blue-600 to-indigo-600 text-white px-6 py-4 flex justify-between items-center shadow-lg">
      

      <h1 className="text-xl font-semibold tracking-wide">
        📝 My Posts
      </h1>

      
      <button
        onClick={() => setShowForm(!showForm)}
        className="bg-white text-blue-600 font-medium px-4 py-2 rounded-full shadow hover:scale-105 transition cursor-pointer"
      >
        {showForm ? "Show Posts" : "Create Post"}
      </button>
    </nav>
  );
}

export default Navbar