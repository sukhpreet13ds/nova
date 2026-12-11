import './style.css';
import './App.css';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import FeaturesStrip from './components/FeaturesStrip';
import ShopByCollection from './components/ShopByCollection';

function App() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <main>
        <Home />
        <FeaturesStrip />
        <ShopByCollection />
      </main>
    </div>
  );
}

export default App;
