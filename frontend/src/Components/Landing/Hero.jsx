import React from 'react'
import { useState, useEffect } from 'react';
import { Card, CardContent, Button } from "@mui/material";
import axios from 'axios';
import CircularProgress from '@mui/material/CircularProgress';
import { motion } from "framer-motion";
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import SearchIcon from '@mui/icons-material/Search';
import { useGetArts } from '../../hooks/useArts';
const Hero = () => {
    const { data, isError, isLoading, error } = useGetArts()
    // console.log(data);
    // console.log("isLoading =", isLoading);
    const [artworksCount, setArtworksCount] = useState(0);
    const [artistsCount, setArtistsCount] = useState(0);
    const [artLoversCount, setArtLoversCount] = useState(0);

    useEffect(() => {
        const targets = { artworks: 10000, artists: 5000, artLovers: 50000 };
        const duration = 2000; // 2 seconds
        const steps = 60; // 60 fps
        const increment = duration / steps;

        const animateCount = (setter, target) => {
            let current = 0;
            const step = target / steps;
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    setter(target);
                    clearInterval(timer);
                } else {
                    setter(Math.floor(current));
                }
            }, increment);
        };

        animateCount(setArtworksCount, targets.artworks);
        animateCount(setArtistsCount, targets.artists);
        animateCount(setArtLoversCount, targets.artLovers);
    }, []);

    // const images = [
    //     "https://www.bing.com/th/id/OIP.Xbd2-I4vEfcecVmSkNulJwHaE7?w=271&h=181&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
    //     "https://www.bing.com/th/id/OIP.eXgQmfE-CylXyGs2qusWTAHaFT?w=253&h=181&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
    //     "https://www.bing.com/th/id/OIP.gRs_qZQgQGJtFRxbBZG8OwHaEX?w=309&h=182&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
    //     "https://www.bing.com/th/id/OIP.16Kz_QFlL9PB9kS5oUjPeQHaE7?w=258&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
    // ]
    
    return (
        <div className="w-full min-h-screen bg-gradient-to-br bg-pink-50 dark:bg-gray-900 p-6 flex flex-col items-center ">
            <div className="w-full max-w-full md:max-w-6xl grid md:grid-cols-2 gap-10 items-center">
                {/* Left Screen  */}
                <div className="space-y-6 " >
                    {/* <div>
                        <img src={logo} alt="App logo" className='w-40 h-12'/>
                    </div> */}
                    {/* <Logo/> */}
                    <div className="rounded-lg w-fit h-6 bg-white dark:bg-gray-800 pl-5 pr-5 flex gap-2">
                        <AutoAwesomeOutlinedIcon sx={{ color: 'purple' }} />
                        <h4 className="text-black dark:text-white">Discover Unique Artwork</h4>
                    </div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-7xl font-extrabold bg-gradient-to-r from-pink-500 to-purple-600 text-transparent bg-clip-text ">
                        Where Artists & Art Lovers Connect
                    </motion.h1>

                    <p className="text-gray-600 dark:text-gray-300 text-xl">
                        Buy original artworks directly from talented artists worldwide.
                        Discover, collect and support creativity.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mt-4 w-full max-w-full">
                        {/* Search Bar */} 
                        <div className="relative flex-grow w-full sm:w-auto md:w-96">
                            <input
                                type="search"
                                placeholder="Search for artworks, artists..."
                                className="w-full sm:w-auto md:w-full h-12 pl-10 pr-4 py-4 rounded-xl border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-400 dark:focus:ring-purple-500 bg-white dark:bg-gray-800 text-black dark:text-white" />
                            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500" />
                        </div>
                        <Button className="h-12 w-full sm:w-24 md:w-32 px-6 py-4 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 text-white" sx={{ color: "white" }}>
                            Search
                        </Button>
                    </div>
                    <div className="flex gap-4">
                        <div>
                            <h1 className=" text-purple-600 dark:text-purple-400 text-3xl">{Math.floor(artworksCount / 1000)}k+</h1>
                            <span className="text-black dark:text-white">ArtWorks</span>
                        </div>
                        <div>
                            <h1 className=" text-purple-600 dark:text-purple-400 text-3xl">{Math.floor(artistsCount / 1000)}k+</h1>
                            <span className="text-black dark:text-white">Artists</span>
                        </div>
                        <div>
                            <h1 className="text-purple-600 dark:text-purple-400 text-3xl">{Math.floor(artLoversCount / 1000)}k+</h1>
                            <span className="text-black dark:text-white">Art Lovers</span>
                        </div>
                    </div>
                </div>
                {/* Right section Containing Images*/}
                <div className="grid grid-cols-2 gap-4">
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
                            data.data.slice(0, 4).map((artwork, index) => (
                                <Card key={index} className="rounded-2xl overflow-hidden shadow-md p-2">
                                <CardContent className="p-0" sx={{ width: '100%', height: '100%' }}>
                                        <img
                                            src={artwork.images[0]}
                                            alt={`Artwork ${index + 1}`}
                                            className="w-full object-cover rounded-lg aspect-square"
                                        />
                                    </CardContent>
                                </Card>
                            ))
                        ) : (
                            <div className="col-span-2 flex justify-center items-center">
                                No artworks available.
                            </div>
                        )
                    }
                </div>
            </div>
        </div>
    );
}

export default Hero