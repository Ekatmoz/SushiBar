import catering from '../assets/Partnerkapcsolat.pdf';
import { useLanguage } from '../i18n/useLanguage';
import { Link } from 'react-router-dom';

const Catering = () => {
  const { t } = useLanguage();

  return (
    <section className='relative bg-[#25252d] z-10 section-padding overflow-hidden'>
      <div className='page-container grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12 items-center'>
        <div className='relative flex justify-center'>
          <div className='absolute inset-0 z-[-1] bg-gradient-to-r from-[#656565] to-[#e99b63] shadow-[0_0_15px_rgba(255,255,255,0.4)] rounded-full blur-2xl opacity-50'></div>
          <img
            className='w-full max-h-[560px] object-contain rounded-[40px] max-w-xs sm:max-w-sm lg:max-w-md'
            src='/Live_sushi.png'
            alt='Sushi Live'
          />
        </div>

        <div className='lg:col-span-2'>
          <div className='flex justify-center lg:justify-start'>
            <div className='gradient-badge mx-0'>
              <div className='gradient-badge-inner'>
                <i className='bx bx-diamond' aria-hidden />
                {t('catering.badge')}
              </div>
            </div>
          </div>
          <h2 className='section-heading text-white text-center lg:text-left mt-6'>{t('catering.title')}</h2>

          <div className='content-stack mt-6 max-w-2xl mx-auto lg:mx-0'>
            <p className='body-copy'>{t('catering.description')}</p>
            <p className='body-copy'>{t('catering.paragraph')}</p>
          </div>
          <div className='mt-8 flex flex-col sm:flex-row flex-wrap items-center lg:items-start justify-center lg:justify-start gap-4'>
            <Link to='/catering' className='btn-primary uppercase'>
              {t('catering.request')}
            </Link>

            <button
              type='button'
              onClick={() => window.open(catering, '_blank')}
              className='inline-flex items-center justify-center border border-[#a7a7a7] py-2.5 px-6 rounded-full text-sm sm:text-lg font-medium tracking-wider transition-all duration-300 hover:bg-[#a7a7a7] uppercase'
            >
              {t('catering.download')}
            </button>
          </div>
        </div>
      </div>

      <img className='absolute top-0 right-0 opacity-60 -z-10' src='/gradient.png' alt='Gradient-img' />
    </section>
  );
};

export default Catering;
