import React, { useState } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import { Card, CardContent, Button } from "@mui/material";
import { useGetArts } from '../../hooks/useArts';
import CircularProgress from '@mui/material/CircularProgress';
// import CommentOutlinedIcon from '@mui/icons-material/CommentOutlined';
const Arts = () => {
  const { data, isError, isLoading, error } = useGetArts();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="p-6 w-full min-h-screen bg-pink-50 dark:bg-gray-900 flex flex-col items-center">

      {/* Search + Buttons */}
      <div className="w-full flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 mt-4 mb-8">

        {/* Search Input */}
        <div className="relative w-full sm:w-96 flex justify-center">
          <input
            type="search"
            placeholder="Search for artworks, artists..."
            className="w-full h-12 pl-10 pr-4 rounded-xl border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-400 dark:focus:ring-purple-500 
              bg-white dark:bg-gray-800 text-black dark:text-white"
          />
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" />
        </div>

        {/* Search Button */}
        <Button
          className="h-12 w-full sm:w-28 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-2xl"
          sx={{ color: "white" }}
        >
          Search
        </Button>

        {/* Filter Button */}
        <Button
          onClick={toggleSidebar}
          className="h-12 w-full sm:w-28 bg-gradient-to-r from-purple-500 to-orange-600 text-white rounded-2xl"
          sx={{ color: "white" }}
        >
          Filter
        </Button>

      </div>

      {/* Cards Grid */}
      <div className="w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {
          isLoading ? (
            <div className="col-span-3 flex justify-center items-center">
              <CircularProgress />
            </div>
          ) : isError ? (
            <div className="col-span-3 text-red-600 flex justify-center items-center">
              Failed to load artworks.
            </div>
          ) : data?.success && data?.data?.length > 0 ? (
            data.data.map((artwork, index) => (
              <Card key={index} className="rounded-2xl overflow-hidden shadow-md p-2">
                <CardContent className="p-0">
                  <img
                    src={artwork.images[0]}
                    alt={`Artwork ${index + 1}`}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <div className="p-4">
                    <h3 className="font-bold text-lg">{artwork.title}</h3>
                    <p className="text-purple-600 font-semibold mt-2">${artwork.price}</p>
                    <Button
                      variant="contained"
                      className="mt-4 w-full bg-purple-500 hover:bg-purple-600 text-white"
                    >
                      Buy Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="col-span-3 flex justify-center items-center">
              No artworks available.
            </div>
          )
        }
      </div>

      {/* Sidebar Filters */}
      {sidebarOpen && (
        <div className="fixed top-0 left-0 h-full w-80 bg-white dark:bg-gray-900 shadow-lg p-6 z-50 overflow-auto transition-all">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Filters</h2>
            <button onClick={toggleSidebar} className="text-gray-900 dark:text-white font-bold text-2xl">&times;</button>
          </div>

          {/* Price Filter */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-300 mb-2">Price</h3>
            <div className="flex gap-4">
              <input type="number" placeholder="Min" className="w-full p-2 rounded border dark:bg-gray-800" />
              <input type="number" placeholder="Max" className="w-full p-2 rounded border dark:bg-gray-800" />
            </div>
          </div>

          {/* Rating Filter */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-300 mb-2">Rating</h3>
            {[1, 2, 3, 4, 5].map((r) => (
              <label key={r} className="flex items-center space-x-2">
                <input type="checkbox" className="h-4 w-4 text-purple-600" />
                <span>{r} star or more</span>
              </label>
            ))}
          </div>

          {/* Category Filter */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold dark:text-gray-300 mb-2">Category</h3>
            {["Paintings", "Digital arts", "Abstract", "Prints", "Sculptures", "Photography"].map((c) => (
              <label key={c} className="flex items-center space-x-2">
                <input type="checkbox" className="h-4 w-4 text-purple-600" />
                <span>{c}</span>
              </label>
            ))}
          </div>

          {/* Apply */}
          <Button className="mt-4 w-full bg-blue-500 hover:bg-purple-600 text-white">Apply</Button>
        </div>
      )}

    </div>
  );
};

export default Arts;
