import HeroSection from './components/HeroSection';
import FlavorSection from './components/FlavorSection';
import TextureSection from './components/TextureSection';
import ProductDetails from './components/ProductDetails';
import CTASection from './components/CTASection';
import './App.css';

function App() {
  return (
    <div className="App">
      <HeroSection />
      <FlavorSection />
      <TextureSection />
      <ProductDetails />
      <CTASection />
    </div>
  );
}

export default App;
