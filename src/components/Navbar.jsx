function Navbar({ searchTerm, setSearchTerm }) {
  return (
    < div className="bg-white shadow-md p-4 flex items-center ">
      <div className="text-2xl font-bold flex gap-10 flex-1 p-2 items-center ">
        < button className="border border-5  text-sm  px-4 py-2 rounded-xl hover:bg-blue-600">
          EN
        </button>

        <input 
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className=" w-2/3 border border-5 font-light border-black rounded-xl text-sm px-6 py-2"
          placeholder="Search name,category etc..."

        />

      </div>
      <div className="flex  flex-1 items-center">

        <h1 className="text-3xl font-extrabold align-center mx-auto">KIXY</h1>
      </div>

      <div className="flex flex-1 gap-4 justify-end">
        <h1 className="text-sm font-light px-4 py-2">LOVED</h1>
        < h1 className="text-sm font-light px-4 py-2">CART</h1>
        <button className="border border-5  text-sm  px-4 py-2 rounded-xl ">
          DIMS
        </button>

      </div>



    </div>
  );
}

export default Navbar;