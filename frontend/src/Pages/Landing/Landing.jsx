// import { Link } from "react-router-dom";
import About from '../../Components/Landing/About';
import Category from '../../Components/Landing/Category';
import FeaturedArtists from '../../Components/Landing/FeaturedArtists';
import FeaturedArtwork from '../../Components/Landing/FeaturedArtwork';
import Footer from '../../Components/Landing/Footer';
import Hero from '../../Components/Landing/Hero';
const Landing = () => {
    // Code for Artwork Artist and Art Lovers number animation
    return (
        <div>
            <Hero />
            <Category />
            <FeaturedArtwork/>
            <About/>
            <FeaturedArtists/>
            <Footer/>
        </div>
    );
};

export default Landing;