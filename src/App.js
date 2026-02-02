import { Route, Routes } from 'react-router-dom';
import styles from "./App.module.css";
import Footer from "./components/Footer";
import NavBar from "./components/NavBar";
import About from './pages/About';
import Gallery from './pages/Gallery';
import Home from './pages/Home';
import IceFishing from './pages/IceFishing';
import TurkeyHunt from './pages/TurkeyHunt';
import WaterfowlHunt from './pages/WaterfowlHunt';
import WhyChooseUs from './pages/WhyChooseUs';

function App() {
  return (
    <div>
      <NavBar />
      <main className={styles.main}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path='/icefishing' element={<IceFishing />} />
          <Route path='/whychooseus' element={<WhyChooseUs />} />
          <Route path='/waterfowlhunt' element={<WaterfowlHunt />} />
          <Route path='/turkeyhunt' element={<TurkeyHunt />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
