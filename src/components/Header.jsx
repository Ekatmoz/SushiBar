import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useLanguage } from '../i18n/useLanguage';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();

  const toggleMobileMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  const navLinkClass = 'text-base tracking-wider transition-colors hover:text-gray-300';

  return (
    <header className='relative z-50'>
      <div className='page-container flex justify-between items-center py-4 gap-4'>
        <Link to='/' className='flex items-center gap-3 z-50 shrink-0'>
          <img
            src='/logo_vector.webp'
            alt=''
            loading='eager'
            decoding='async'
            className='h-auto w-14 sm:w-16 md:w-20 shrink-0'
          />
          <h1 className='m-0 leading-none'>
            <span className='block text-2xl sm:text-3xl md:text-4xl font-semibold tracking-wide text-white'>NAMI</span>
            <span className='block mt-1 text-[0.65rem] sm:text-xs md:text-sm font-light tracking-[0.2em] uppercase text-gray-300 whitespace-nowrap'>
              Sushi &amp; Wok Bar
            </span>
          </h1>
        </Link>

        <nav className='hidden lg:flex items-center gap-4 xl:gap-7 text-sm xl:text-base'>
          <Link className={navLinkClass} to='/'>
            {t('nav.home')}
          </Link>
          <Link className={navLinkClass} to='/catering'>
            {t('nav.catering')}
          </Link>
          <Link className={navLinkClass} to='/menu'>
            {t('nav.menu')}
          </Link>
          <Link className={navLinkClass} to='/workshop'>
            {t('nav.workshop')}
          </Link>
          <button
            type='button'
            name='festin-button'
            data-festin-role='opener'
            className={`${navLinkClass} bg-transparent border-0 p-0 cursor-pointer`}
          >
            {t('nav.giftVoucher')}
          </button>
          <a className={navLinkClass} href='https://asianmarket.hu/' target='_blank' rel='noopener noreferrer'>
            {t('nav.webShop')}
          </a>
          <div className='flex items-center gap-2'>
            <button
              type='button'
              onClick={() => setLang('en')}
              className={`text-xs px-2 py-1 rounded ${lang === 'en' ? 'bg-white text-black' : 'bg-[#2a2a2a]'}`}
            >
              EN
            </button>
            <button
              type='button'
              onClick={() => setLang('hu')}
              className={`text-xs px-2 py-1 rounded ${lang === 'hu' ? 'bg-white text-black' : 'bg-[#2a2a2a]'}`}
            >
              HU
            </button>
          </div>
        </nav>

        <a className={`hidden xl:block shrink-0 ${navLinkClass}`} href='tel:+36707916990'>
          +3670 791 6990
        </a>

        <button onClick={toggleMobileMenu} className='lg:hidden text-3xl p-2 z-50' aria-label='Toggle mobile menu'>
          <i className={`bx ${menuOpen ? 'bx-x' : 'bx-menu'}`}></i>
        </button>
      </div>

      {menuOpen && (
        <div className='fixed inset-x-0 top-[5.5rem] bottom-0 p-5 lg:hidden z-40 bg-black bg-opacity-70 backdrop-blur-md overflow-y-auto'>
          <nav className='flex flex-col gap-6 items-center py-6'>
            <Link to='/' onClick={closeMenu} className={navLinkClass}>
              {t('nav.home')}
            </Link>
            <Link to='/about' onClick={closeMenu} className={navLinkClass}>
              {t('nav.about')}
            </Link>
            <Link to='/catering' onClick={closeMenu} className={navLinkClass}>
              {t('nav.catering')}
            </Link>
            <Link to='/menu' onClick={closeMenu} className={navLinkClass}>
              {t('nav.menu')}
            </Link>
            <Link to='/workshop' onClick={closeMenu} className={navLinkClass}>
              {t('nav.workshop')}
            </Link>
            <button
              type='button'
              name='festin-button'
              data-festin-role='opener'
              onClick={closeMenu}
              className={`${navLinkClass} bg-transparent border-0 p-0 cursor-pointer`}
            >
              {t('nav.giftVoucher')}
            </button>

            <a
              href='https://asianmarket.hu/'
              target='_blank'
              onClick={closeMenu}
              className={navLinkClass}
              rel='noopener noreferrer'
            >
              {t('nav.webShop')}
            </a>
            <div className='flex items-center gap-2'>
              <button
                type='button'
                onClick={() => setLang('en')}
                className={`text-xs px-2 py-1 rounded ${lang === 'en' ? 'bg-white text-black' : 'bg-[#2a2a2a]'}`}
              >
                EN
              </button>
              <button
                type='button'
                onClick={() => setLang('hu')}
                className={`text-xs px-2 py-1 rounded ${lang === 'hu' ? 'bg-white text-black' : 'bg-[#2a2a2a]'}`}
              >
                HU
              </button>
            </div>
            <a href='tel:+36707916990' onClick={closeMenu} className={navLinkClass}>
              +3670 791 6990
            </a>
            <a
              href='https://rendeles.sushibarsiofok.com/rendeles'
              onClick={closeMenu}
              className='btn-primary'
            >
              {t('nav.orderNow')} <i className='bx bx-right-arrow-alt' aria-hidden />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
