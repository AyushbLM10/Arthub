import { Card, CardContent, Button } from '@mui/material'
import React from 'react'
import artworks from '../../assets/artworks.json'
import CircularProgress from '@mui/material/CircularProgress';
import { Link } from 'react-router-dom'
import { useGetArts } from '../../hooks/useArts'

const FeaturedArtwork = () => {
    const { data, isError, isLoading, error } = useGetArts()
    console.log("Featured Artworks Data = ", data);
    return (
        <div className='flex flex-col items-center mt-36'>
            <h1 className='text-4xl font-bold mb-4'>Featured Artworks</h1>
            <p className='mb-6'>Handpicked masterpiece from our talented artists</p>
            <div className="grid grid-cols-3 gap-y-10 gap-x-10">
                {
                    isLoading ? (
                        <div className="col-span-2 flex justify-center items-center">
                            <CircularProgress />

                        </div>
                    ) : isError ? (
                        <div className="col-span-2 text-red-600 flex justify-center items-center">
                            Failed to load artworks.
                        </div>
                    ) : data && data.success && data.data && data.data.length > 0 ? (
                        data.data.slice(0, 6).map((artwork, index) => (
                            <Card key={index} className="rounded-2xl overflow-hidden shadow-md p-2">
                                <CardContent className="p-0">
                                    <>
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
                                    </>
                                </CardContent>
                            </Card>
                        ))
                    ) : (
                        <div className="col-span-2 flex justify-center items-center">
                            No artworks available.
                        </div>
                    )
                }
                {/* {artworks.map((artwork, index) => (
                    <Card key={index} className="rounded-2xl overflow-hidden shadow-md h-auto hover:shadow-xl hover:scale-105 hover:bg-gray-50 cursor-pointer transition-all duration-300">
                        <CardContent className="p-0">
                            <img src={artwork.imageUrl} alt={artwork.artName} className="w-full h-48 object-cover" />
                            <div className="p-4">
                                <h3 className="font-bold text-lg">{artwork.artName}</h3>
                                <p className="text-gray-600">{artwork.artistName}</p>
                                <p className="text-purple-600 font-semibold mt-2">${artwork.price}</p>
                                <Button variant="contained" className="mt-4 w-full bg-purple-500 hover:bg-purple-600 text-white">
                                    Buy Now
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))} */}
            </div>
            <div className='mt-12'>
                <Button variant="contained" className=" bg-purple-500 hover:bg-purple-600 text-white w-40">
                    <Link to='/arts' >View All</Link>
                </Button>
            </div>
        </div>
    )
}

export default FeaturedArtwork