import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import FeaturedMovies from './components/FeaturedMovies';
import NowShowing from './components/NowShowing';
import Trailers from './components/Trailers';
import ComingSoon from './components/ComingSoon';
import Experience from './components/Experience';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <StatsBar />
      <FeaturedMovies />
      <NowShowing />
      <Trailers />
      <ComingSoon />
      <Experience />
      <Footer />
    </>
  );
}
