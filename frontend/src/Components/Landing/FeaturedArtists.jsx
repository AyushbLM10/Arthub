import { Card, CardContent, Button } from '@mui/material'
import React from 'react'
import artists from '../../assets/artists.json'

const FeaturedArtists = () => {
  return (
    <div className='flex flex-col items-center mt-20 bg-gradient-to-br bg-pink-50 dark:bg-gray-900 p-6 rounded-2xl'>
      <h1 className='text-4xl font-bold mb-4'>Featured Artists</h1>
      <p className='mb-20 ml-11'>Meet the talented creators behind the masterpiece</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-32">
        {artists.map((artist, index) => (
          <Card key={index} className="rounded-2xl overflow-hidden shadow-md h-auto hover:shadow-xl hover:scale-105 hover:bg-gray-50 cursor-pointer transition-all duration-300">
            <CardContent className="p-0">
              <img src={artist.profileImage} alt={artist.name} className="w-48 rounded-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="font-bold text-lg">{artist.name}</h3>
                <p className="text-gray-600">{artist.category}</p>
                <p className="text-purple-600 font-semibold mt-2">Rating: {artist.averageRating}/5</p>
                <p className="text-gray-500">Total Artworks: {artist.totalArtworks}</p>
                <Button variant="contained" className="mt-4 w-full bg-purple-500 hover:bg-purple-600 text-white">
                  View Profile
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default FeaturedArtists