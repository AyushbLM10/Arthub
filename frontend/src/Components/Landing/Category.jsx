import React from 'react'
import BrushIcon from '@mui/icons-material/Brush';
import FilterIcon from '@mui/icons-material/Filter';
import PaletteIcon from '@mui/icons-material/Palette';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import CategoryIcon from '@mui/icons-material/Category';
import TagIcon from '@mui/icons-material/Tag';

const Category = () => {
  return (
    <div className='flex flex-col items-center mt-20'>
      <h1 className="text-4xl font-bold mb-4">Explore by Category</h1>
      <p className="mb-6">Find the perfect artwork for your collection</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-10 gap-y-4 md:gap-x-40 md:gap-y-8">
        <div className="p-4 rounded-xl text-center bg-white shadow-md hover:shadow-xl hover:scale-105 hover:bg-gray-50 cursor-pointer transition-all duration-300">
          <div className='flex items-center justify-center bg-gradient-to-r from-pink-400 to-purple-500 hover:from-pink-500 hover:to-purple-600 rounded-xl h-14 w-14 mx-auto mb-2 transition-all duration-300'>
            <BrushIcon sx={{ color: "white" }} />
          </div>
          <p className="font-semibold text-gray-800 hover:text-pink-600 transition-colors duration-300">Paintings</p>
        </div>
        <div className="p-4 rounded-xl text-center bg-white shadow-md hover:shadow-xl hover:scale-105 hover:bg-gray-50 cursor-pointer transition-all duration-300">
          <div className='flex items-center justify-center bg-gradient-to-r from-pink-700 to-orange-500 hover:from-pink-800 hover:to-orange-600 rounded-xl h-14 w-14 mx-auto mb-2 transition-all duration-300'>
            <FilterIcon sx={{ color: "white" }} />
          </div>
          <p className="font-semibold text-gray-800 hover:text-orange-600 transition-colors duration-300">Digital Arts</p>
        </div>
        <div className="p-4 rounded-xl text-center bg-white shadow-md hover:shadow-xl hover:scale-105 hover:bg-gray-50 cursor-pointer transition-all duration-300">
          <div className='flex items-center justify-center bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 rounded-xl h-14 w-14 mx-auto mb-2 transition-all duration-300'>
            <PaletteIcon sx={{ color: "white" }} />
          </div>
          <p className="font-semibold text-gray-800 hover:text-yellow-600 transition-colors duration-300">Abstract</p>
        </div>
        <div className="p-4 rounded-xl text-center bg-white shadow-md hover:shadow-xl hover:scale-105 hover:bg-gray-50 cursor-pointer transition-all duration-300">
          <div className='flex items-center justify-center bg-gradient-to-r from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 rounded-xl h-14 w-14 mx-auto mb-2 transition-all duration-300'>
            <TagIcon sx={{ color: "white" }} />
          </div>
          <p className="font-semibold text-gray-800 hover:text-green-600 transition-colors duration-300">Prints</p>
        </div>
        <div className="p-4 rounded-xl text-center bg-white shadow-md hover:shadow-xl hover:scale-105 hover:bg-gray-50 cursor-pointer transition-all duration-300">
          <div className='flex items-center justify-center bg-gradient-to-r from-blue-400 to-blue-700 hover:from-blue-500 hover:to-blue-800 rounded-xl h-14 w-14 mx-auto mb-2 transition-all duration-300'>
            <CategoryIcon sx={{ color: "white" }} />
          </div>
          <p className="font-semibold text-gray-800 hover:text-blue-600 transition-colors duration-300">Sculptures</p>
        </div>
        <div className="p-4 rounded-xl text-center bg-white shadow-md hover:shadow-xl hover:scale-105 hover:bg-gray-50 cursor-pointer transition-all duration-300">
          <div className='flex items-center justify-center bg-gradient-to-r from-pink-400 to-purple-500 hover:from-pink-500 hover:to-purple-600 rounded-xl h-14 w-14 mx-auto mb-2 transition-all duration-300'>
            <CameraAltIcon sx={{ color: "white" }} />
          </div>
          <p className="font-semibold text-gray-800 hover:text-purple-600 transition-colors duration-300">Photography</p>
        </div>
      </div>
    </div>
  )
}

export default Category
