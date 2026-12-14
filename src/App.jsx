import './style.css';
import './App.css';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import FeaturesStrip from './components/FeaturesStrip';
import ShopByCollection from './components/ShopByCollection';
import NewArrivals from './components/NewArrivals';
import PopularCollection from './components/PopularCollection';
import SoftBanner from './components/SoftBanner';
import MeetNextFavourite from './components/MeetNextFavourite';
import FindTheirHappy from './components/FindTheirHappy';
import MadeForSmiles from './components/MadeForSmiles';
import FaqSection from './components/FaqSection';
import DeliveryStrip from './components/DeliveryStrip';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <main>
        <Home />
        <FeaturesStrip />
        <ShopByCollection />
        <NewArrivals />
        <PopularCollection />
        <SoftBanner />
        <MeetNextFavourite />
        <FindTheirHappy />
        <MadeForSmiles />
        <FaqSection />
        <DeliveryStrip />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

export default App;
