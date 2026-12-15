import './style.css';
import './App.css';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import Checkout from './pages/Checkout';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsConditions from './pages/TermsConditions';
import CartDrawer from './components/CartDrawer';
import { CartProvider } from './context/CartContext';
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
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function HomePage() {
  return (
    <>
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
    </>
  );
}

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="app-wrapper">
          <Navbar />
          <CartDrawer />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product" element={<ProductDetail />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsConditions />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
