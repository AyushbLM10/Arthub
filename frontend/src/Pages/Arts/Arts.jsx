
import React, { useState } from 'react'
import SearchIcon from '@mui/icons-material/Search';
import { Card, CardContent, Button } from "@mui/material";
import { useGetArts } from '../../hooks/useArts';
import CircularProgress from '@mui/material/CircularProgress';

const Arts = () => {
  const { data, isError, isLoading, error } = useGetArts()
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Placeholder: filter states and handlers can be added here for full functionality

  return (
    <div className="p-12 w-full min-h-screen bg-gradient-to-br bg-pink-50 dark:bg-gray-900 flex flex-col items-center">
      {/* Search Bar and Filter Button */}
      <div className='flex items-center gap-6 mt-4 mb-8'>

        <div className="relative">
          <input
            type="search"
            placeholder="Search for artworks, artists..."
            className="w-96 h-12 pl-10 pr-4 py-4 rounded-xl border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-400 dark:focus:ring-purple-500 bg-white dark:bg-gray-800 text-black dark:text-white" />
          <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500" />
        </div>
        <Button className="h-12 w-24  px-6 py-4 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 text-white" sx={{ color: "white" }}>
          Search
        </Button>
        <Button onClick={toggleSidebar} className="h-12 w-24  px-6 py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-orange-600 text-white" sx={{ color: "white" }}>
          Filter
        </Button>
      </div>

      {/* Images grid below the search/filter controls */}
      <div className="w-full max-w-6xl grid grid-cols-3 gap-8">
        {
          isLoading ? (
            <div className="col-span-3 flex justify-center items-center">
              <CircularProgress />
            </div>
          ) : isError ? (
            <div className="col-span-3 text-red-600 flex justify-center items-center">
              Failed to load artworks.
            </div>
          ) : data && data.success && data.data && data.data.length > 0 ? (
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
                    {/* <p className="text-gray-600">{artwork.artistName}</p> */}
                    <p className="text-purple-600 font-semibold mt-2">${artwork.price}</p>
                    <Button variant="contained" className="mt-4 w-full bg-purple-500 hover:bg-purple-600 text-white">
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

      {/* Sidebar */}
      {sidebarOpen && (
        <div className="fixed top-0 left-0 h-full w-80 bg-white dark:bg-gray-900 shadow-lg p-6 z-50 overflow-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Filters</h2>
            <button onClick={toggleSidebar} className="text-gray-900 dark:text-white font-bold text-2xl leading-none">&times;</button>
          </div>

          {/* Price Filter */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-300 mb-2">Price</h3>
            <div className="flex gap-4">
              <input
                type="number"
                placeholder="Min"
                className="w-full py-2 px-3 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-black dark:text-white"
              />
              <input
                type="number"
                placeholder="Max"
                className="w-full py-2 px-3 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-black dark:text-white"
              />
            </div>
          </div>

          {/* Rating Filter */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-300 mb-2">Rating</h3>
            <div className="space-y-2">
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="form-checkbox h-4 w-4 text-purple-600" />
                <span>1 star or more</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="form-checkbox h-4 w-4 text-purple-600" />
                <span>2 stars or more</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="form-checkbox h-4 w-4 text-purple-600" />
                <span>3 stars or more</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="form-checkbox h-4 w-4 text-purple-600" />
                <span>4 stars or more</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="form-checkbox h-4 w-4 text-purple-600" />
                <span>5 stars</span>
              </label>
            </div>
          </div>

          {/* Category Filter */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-300 mb-2">Category</h3>
            <div className="space-y-2">
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="form-checkbox h-4 w-4 text-purple-600" />
                <span>Paintings</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="form-checkbox h-4 w-4 text-purple-600" />
                <span>Digital arts</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="form-checkbox h-4 w-4 text-purple-600" />
                <span>Abstract</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="form-checkbox h-4 w-4 text-purple-600" />
                <span>Prints</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="form-checkbox h-4 w-4 text-purple-600" />
                <span>Sculptures</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="form-checkbox h-4 w-4 text-purple-600" />
                <span>Photography</span>
              </label>
            </div>
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="grid grid-cols-3 gap-8 flex-1">
        {
          isLoading ? (
            <div className="col-span-3 flex justify-center items-center">
              <CircularProgress />
            </div>
          ) : isError ? (
            <div className="col-span-3 text-red-600 flex justify-center items-center">
              Failed to load artworks.
            </div>
          ) : data && data.success && data.data && data.data.length > 0 ? (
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
                    {/* <p className="text-gray-600">{artwork.artistName}</p> */}
                    <p className="text-purple-600 font-semibold mt-2">${artwork.price}</p>
                    <Button variant="contained" className="mt-4 w-full bg-purple-500 hover:bg-purple-600 text-white">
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
    </div>
  )
}

export default Arts
