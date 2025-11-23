import React from 'react';
import About from '../../Components/Landing/About';
import Category from '../../Components/Landing/Category';
import FeaturedArtists from '../../Components/Landing/FeaturedArtists';
import FeaturedArtwork from '../../Components/Landing/FeaturedArtwork';
import Footer from '../../Components/Landing/Footer';
import Hero from '../../Components/Landing/Hero';
import CommunityIconButton from '../../Components/CommunityIconButton';

const Landing = () => {
    return (
        <div>
            <Hero />
            <Category />
            <FeaturedArtwork />
            <About />
            <FeaturedArtists />
            <Footer />
            <CommunityIconButton />
        </div>
    );
};

export default Landing;
