import 'animate.css';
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
import Category from './pages/Category';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import Profile from './pages/Profile';
import DeliveryInfo from './pages/DeliveryInfo';
import ReturnsExchanges from './pages/ReturnsExchanges';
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
import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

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

function ScrollAnimator() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);

    const selectors = [
      '.hero-content',
      '.hero-image-wrap',
      '.feature-item',
      '.section-heading-wrap',
      '.new-arrivals-content',
      '.soft-banner-inner',
      '.favourite-header',
      '.happy-heading',
      '.smiles-heading',
      '.faq-left',
      '.faq-item',
      '.delivery-item',
      '.newsletter-left',
      '.newsletter-right',
      '.shop-feature-banner',
      '.category-hero-inner',
      '.category-toolbar',
      '.about-content',
      '.contact-map-wrap',
      '.pd-gallery',
      '.pd-info',
      '.pd-details-section',
    ].join(', ');

    const elements = Array.from(document.querySelectorAll(selectors));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate__animated', 'animate__fadeInUp');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    const rafId = requestAnimationFrame(() => {
      elements.forEach((el) => {
        el.classList.remove('animate__animated', 'animate__fadeInUp');
        observer.observe(el);
      });
    });

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}

function App() {
  return (
    <CartProvider>
      <Router>
        <ScrollAnimator />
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
              <Route path="/category" element={<Category />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/delivery-info" element={<DeliveryInfo />} />
              <Route path="/returns" element={<ReturnsExchanges />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
