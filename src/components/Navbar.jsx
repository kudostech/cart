import React, { useState } from "react";

function Navbar({ searchTerm, setSearchTerm,selectedLanguage, setSelectedLanguage }) {
  
  const [showLanguages, setShowLanguages] = useState(false);
  const languages = ["En", "Fr", "Sp", "Ger", "Ital", "Por", "Dut", "Jap", "Chi"];

  return (
    <div className="bg-white shadow-md p-4 px-10 flex items-center ">
      {/* Container wraps both button and dropdown */}
      <div 
        className="relative" 
        onMouseEnter={() => setShowLanguages(true)} 
        onMouseLeave={() => setShowLanguages(false)}
      >
        <button className="flex items-center border border-5 p-1.5 px-4 rounded-xl gap-2">
          {selectedLanguage} <span>⌄</span>
        </button>

        {showLanguages && (
          /* REMOVED mt-2 and ADDED pt-2 to bridge the hover gap */
          <div className="absolute left-0 top-full z-50 pt-2 w-40">
            {/* Inner container provides the styling */}
            <div className="rounded-lg bg-white shadow-lg border">

              {languages.map((language) => (
                <button
                  key={language}
                  onClick={() => setSelectedLanguage(language)}
                  className="block w-full px-4 py-2 text-left hover:bg-gray-100 first:rounded-t-lg last:rounded-b-lg"
                >
                  {language}
                </button>
              ))}

            </div>
          </div>
        )}
      </div>

      <div className="text-2xl font-bold flex gap-10 flex-1 p-2 items-center ">
        <input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className=" w-2/3 border border-5 font-light border-black rounded-2xl text-sm px-6 py-2"
          placeholder="Search name,category etc..."
        />
      </div>

      <div className="flex flex-1 items-center">
        <h1 className="text-3xl font-extrabold align-center mx-auto">KIXY</h1>
      </div>

      <div className="flex flex-1 gap-4 justify-end">
        <h1 className="text-sm font-light px-4 py-2">LOVED</h1>
        <h1 className="text-sm font-light px-4 py-2">CART</h1>
        <button className="border border-5 text-sm px-4 py-2 rounded-xl ">
          DIMS
        </button>
      </div>
    </div>
  );
}

export default Navbar;
