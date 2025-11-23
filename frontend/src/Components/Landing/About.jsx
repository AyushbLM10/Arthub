// ...existing code...
import React from 'react'
import GroupAddOutlinedIcon from '@mui/icons-material/GroupAddOutlined';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import SentimentSatisfiedOutlinedIcon from '@mui/icons-material/SentimentSatisfiedOutlined';
const About = () => {
  return (
    <div className='flex flex-col items-center mt-20'>
            <h1 className='text-4xl font-bold mb-4'>How it Works</h1>
            <p className='mb-6 hidden md:block'>Start your Art Journey with four simple steps</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 p-16 gap-y-8">
                <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md h-56 hover:shadow-lg hover:scale-105 transition-all duration-300">
                    <div className="w-16 h-16 mb-4 bg-gradient-to-r from-red-400 to-orange-500 rounded-lg flex items-center justify-center text-white"><GroupAddOutlinedIcon/></div>
                    <h3 className="text-xl font-semibold mb-2">Create Account</h3>
                    <p className="text-center hidden sm:block">Sign up as an artist to sell or as a buyer to collect artworks.</p>
                </div>
                <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md h-56 hover:shadow-lg hover:scale-105 transition-all duration-300">
                    <div className="w-16 h-16 mb-4 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg flex items-center justify-center text-white"><SearchOutlinedIcon/></div>
                    <h3 className="text-xl font-semibold mb-2">Discover Art</h3>
                    <p className="text-center hidden sm:block">Browse through thousands of unique artworks from talented artists worldwide.</p>
                </div>
                <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md h-56 hover:shadow-lg hover:scale-105 transition-all duration-300">
                    <div className="w-16 h-16 mb-4 bg-gradient-to-r from-green-400 to-blue-500 rounded-lg flex items-center justify-center text-white"><ShoppingCartOutlinedIcon/></div>
                    <h3 className="text-xl ml-8 sm:ml-0 font-semibold mb-2">Purchase Art Securely</h3>
                    <p className="text-center hidden sm:block">Buy original artworks with secure payment and guarenteed authenticity.</p>
                </div>
                <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md h-56 hover:shadow-lg hover:scale-105 transition-all duration-300">
                    <div className="w-16 h-16 mb-4 bg-gradient-to-r from-purple-400 to-orange-500 rounded-lg flex items-center justify-center text-white"><SentimentSatisfiedOutlinedIcon/></div>
                    <h3 className="text-xl font-semibold mb-2">Enjoy & Support </h3>
                    <p className="text-center hidden sm:block">Recieve your artworks and support artist directly with purchase and reviews.</p>
                </div>
            </div>
        </div>
  )
}

export default About
// ...existing code...