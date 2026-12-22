import { lazy, Suspense, useEffect, useState } from 'react';
import Hero from './components/Hero';
import Popular from './components/Popular';
import Wok from './components/Wok';
import Banner from './components/Banner';
import Catering from './components/Catering';

const AboutUs = lazy(() => import('./components/AboutUs'));

const Home = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(true);
  }, []);

  return (
    <div>
      <img className='absolute top-0 right-0 opacity-60 -z-10' src='/gradient.png' alt='Gradient-img' />
      <div className='h-0 w-[40rem] absolute top-[20%] right-[-5%] shadow-[0_0_900px_20px_#e99b63] -rotate-[30deg]'></div>
      {isOpen && (
        <div className='fixed inset-0 z-50 flex items-center justify-center'>
          <div className='fixed inset-0 bg-gray-500/75' onClick={() => setIsOpen(false)}></div>
          <div className='relative bg-opacity-60 bg-white border border-gray-200 rounded-lg shadow-xl max-w-lg w-full mx-4 p-6 z-10'>
            <div
              className='w-full h-64 rounded-xl bg-center bg-cover bg-no-repeat border-2 border-gray-200'
              style={{ backgroundImage: "url('/christmas.webp')" }}
            ></div>
            <h3 className='text-md text-center text-gray-900 mt-4 text-pretty sm:text-xl/6'>
              🎄 Kedves Vendégeink! 🎄
            </h3>
            <p className='text-sm text-center text-gray-900 mt-3 leading-7 text-pretty sm:text-sm'>
              December 24-re minden előrendelési helyünk betelt, így erre a napra sajnos már nem tudunk több rendelést
              fogadni. ❤️ Weboldalunkon a rendelési lehetőség adminisztrációs okok miatt átmenetileg szünetel.
            </p>

            <p className='text-sm text-center text-gray-900 mt-3 leading-7 text-pretty sm:text-sm'>
              🚗 Addig is a telefonon leadott rendeléseiteket december 22-én és 23-án Siófokon és környékén INGYENESEN
              kiszállítjuk!
            </p>
            <p className='text-sm text-center text-gray-900 mt-3 leading-7 text-pretty sm:text-sm'>
              🥂 Szilveszteri előrendeléseiteket december 27. és 29. között várjuk szeretettel!
            </p>

            <div className='mt-6 flex justify-end gap-2'>
              <a
                className='px-4 py-2 bg-gray-600 rounded hover:bg-gray-300'
                href='https://rendeles.sushibarsiofok.com/rendeles'
                target='_blank'
                rel='noopener noreferrer'
              >
                Rendelj most
              </a>

              <button onClick={() => setIsOpen(false)} className='px-4 py-2 bg-gray-600 rounded hover:bg-gray-300'>
                OK
              </button>
            </div>
          </div>
        </div>
      )}
      <Hero />
      <Banner />
      <Popular />
      <Wok />
      <Catering />
      <Suspense fallback={null}>
        <AboutUs />
      </Suspense>
    </div>
  );
};

export default Home;
