import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/useLanguage';

const Wok = () => {
  const { t } = useLanguage();

  return (
    <section className='section-padding'>
      <div className='page-container'>
        <div className='flex justify-center'>
          <div className='gradient-badge'>
            <div className='gradient-badge-inner'>
              <svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' fill='currentColor' viewBox='0 0 24 24'>
                <path d='M20.55 1.68 17.78 10h-1.39l2.56-7.68-1.9-.63-1.76 5.27C14.15 4.62 11.76 3 9 3c-3.86 0-7 3.14-7 7v1c0 3.61 1.9 6.87 5 8.66V21c0 .55.45 1 1 1h8c.55 0 1-.45 1-1v-1.34c3.1-1.78 5-5.05 5-8.66 0-.55-.45-1-1-1h-1.11l2.56-7.68-1.9-.63ZM9 5c2.76 0 5 2.24 5 5h-1.5c0-1.93-1.57-3.5-3.5-3.5S5.5 8.07 5.5 10H4c0-2.76 2.24-5 5-5m1.5 5h-3c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5m5.06 8.16c-.34.17-.56.52-.56.9V20H9v-.94c0-.38-.22-.73-.56-.9A7.93 7.93 0 0 1 4.06 12h15.88a7.94 7.94 0 0 1-4.38 6.16'></path>
              </svg>
              {t('wok.badge')}
            </div>
          </div>
        </div>
        <h2 className='section-heading text-white text-center mt-6'>{t('wok.title')}</h2>
        <div className='mt-10 grid gap-4 sm:mt-16 lg:grid-cols-4 lg:grid-rows-2'>
          <div className='lg:col-span-2 min-h-[16rem] bg-[url(/wok.webp)] bg-center bg-cover rounded-lg flex'>
            <div className='px-8 pt-4 pb-6 sm:px-10 sm:pt-10 w-full lg:h-1/2 bg-gradient-to-t from-black/70 to-black/20'>
              <p className='text-lg font-medium text-shadow-lg/20 tracking-tight text-[#fefefc] max-lg:text-center'>
                Kao Pad
              </p>
              <p className='mt-2 max-w-lg text-sm/6 text-[#fefefc] max-lg:text-center text-shadow-lg/20'>
                {t('wok.kaoPadDesc')}
              </p>
              <p className='mt-2 text-shadow-lg/20 max-lg:text-center'>4990Ft</p>
            </div>
          </div>

          <div className='max-lg:row-start-1 min-h-[16rem] bg-[url(/epic-food.webp)] bg-center bg-cover rounded-lg'></div>

          <div className='relative lg:row-span-2 min-h-[16rem] bg-[#25252d] rounded-xl flex flex-col overflow-hidden'>
            <div className="absolute inset-0 lg:hidden bg-[url('/wok2.webp')] bg-cover bg-center">
              <div className='absolute inset-0 bg-gradient-to-t from-black/70 to-black/20'></div>
            </div>

            <div className='relative z-10 px-8 pt-8 pb-6 sm:px-10 sm:pt-10'>
              <p className='text-lg font-medium text-white max-lg:text-center'>Pad Thai</p>
              <p className='mt-2 text-sm text-gray-300 max-lg:text-center'>{t('wok.padThaiDesc')}</p>
              <p className='mt-2 text-white font-semibold max-lg:text-center'>4990 Ft</p>
            </div>

            <div className="hidden lg:flex relative w-full flex-1 items-center justify-center p-4 bg-[url('/wok2.webp')] bg-center bg-cover rounded-lg"></div>
          </div>

          <div className='max-lg:row-start-3 lg:col-start-1 lg:row-start-2 min-h-[16rem] bg-[url(/fryingpan.webp)] bg-center bg-cover rounded-lg'></div>

          <div className='relative lg:col-span-2 min-h-[16rem] flex overflow-hidden rounded-lg'>
            <div className="absolute inset-0 lg:hidden bg-[url('/tonkatsu.webp')] bg-cover bg-center">
              <div className='absolute inset-0 bg-gradient-to-t from-black/70 to-black/20'></div>
            </div>

            <div className='absolute inset-px rounded-lg bg-[#25252d] max-lg:hidden max-lg:rounded-b-4xl lg:rounded-r-4xl' />

            <div className='relative z-10 p-6 sm:p-8 flex flex-col justify-center'>
              <p className='text-lg font-medium tracking-tight text-white max-lg:text-center'>Tonkatsu</p>
              <p className='mt-2 max-w-lg text-sm/6 text-gray-300 max-lg:text-center'>{t('wok.tonkatsuDesc')}</p>
              <p className='mt-2 text-white font-semibold max-lg:text-center'>4990 Ft</p>
            </div>

            <div className='hidden lg:flex relative w-full items-center justify-center p-4'>
              <img
                src='/tonkatsu.webp'
                alt='Tonkatsu'
                className='w-full h-auto max-h-[28rem] object-contain rounded-lg'
              />
            </div>
          </div>
        </div>
        <div className='section-actions'>
          <a href='https://rendeles.sushibarsiofok.com/rendeles' className='btn-primary'>
            {t('wok.orderNow')} <i className='bx bx-right-arrow-alt' aria-hidden />
          </a>

          <Link to='/menu' className='btn-ghost'>
            {t('wok.menu')}
            <span aria-hidden='true'>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Wok;
