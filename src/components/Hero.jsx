import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/useLanguage';

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section className='relative overflow-hidden'>
      <div className='page-container flex flex-col-reverse lg:flex-row items-center justify-between gap-8 lg:gap-12 py-10 lg:py-16 lg:min-h-[calc(90vh-6rem)]'>
        <div className='relative z-10 w-full max-w-xl'>
          <div className='gradient-badge mx-0'>
            <div className='gradient-badge-inner'>
              <i className='bx bx-basket' aria-hidden />
              <a href='https://rendeles.sushibarsiofok.com/rendeles'>{t('hero.orderNow')}</a>
            </div>
          </div>

          <h1 className='page-heading mt-8'>
            {t('hero.title1')}
            <br />
            {t('hero.title2')}
          </h1>

          <div className='flex flex-wrap gap-4 mt-8'>
            <a
              className='inline-flex items-center gap-2 border border-[#2a2a2a] py-2 sm:py-3 px-4 sm:px-5 rounded-full sm:text-lg text-sm font-semibold tracking-wider transition-all duration-300 hover:bg-[#a7a7a7]'
              href='https://reservours.com/sushibarsiofok/tablereservation?s=website'
              target='_blank'
              rel='noopener noreferrer'
            >
              <i className='bx bx-calendar-star' aria-hidden />
              {t('hero.reserveTable')}
            </a>
            <Link
              className='inline-flex items-center gap-2 border border-[#2a2a2a] py-2 sm:py-3 px-8 sm:px-10 rounded-full sm:text-lg text-sm font-semibold tracking-wider transition-all duration-300 hover:bg-[#1a1a1a] bg-gray-300 text-black hover:text-white'
              to='/menu'
            >
              <i className='bx bxs-food-menu' aria-hidden />
              {t('hero.menu')}
            </Link>
          </div>
        </div>
        <div className='relative w-full flex justify-center lg:justify-end pointer-events-none'>
          <img
            src='/sushi.webp'
            alt='Sushi image'
            width={650}
            height={650}
            fetchPriority='high'
            decoding='async'
            className='w-full max-w-[650px] h-auto object-contain'
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
