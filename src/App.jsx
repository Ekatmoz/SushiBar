import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Workshop from './components/Workshop';
import Snowfall from './components/Snowfall';

const Home = lazy(() => import('./Home'));
const Menu = lazy(() => import('./components/Menu'));
const AboutUs = lazy(() => import('./components/AboutUs'));
const CateringScreen = lazy(() => import('./components/CateringScreen'));

function PageFallback() {
  return <div className='min-h-[50vh]' aria-hidden />;
}

function App() {
  return (
    <div className='flex min-h-screen flex-col'>
      <Snowfall />
      <Header />
      <main className='flex-1'>
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/menu' element={<Menu />} />
            <Route path='/about' element={<AboutUs />} />
            <Route path='/catering' element={<CateringScreen />} />
            <Route path='/workshop' element={<Workshop />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default App;
