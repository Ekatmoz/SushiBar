import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/useLanguage';

const WorkshopCtas = ({ t, className }) => (
  <div className={className}>
    <a
      href='https://gofest.in/niZZiu'
      target='_blank'
      rel='noopener noreferrer'
      className='inline-flex items-center justify-center border border-[#a7a7a7] py-2.5 px-6 rounded-full text-sm sm:text-lg lg:text-sm font-medium tracking-wider lg:whitespace-nowrap transition-all duration-300 hover:bg-[#a7a7a7] uppercase w-full sm:w-auto lg:flex-1'
    >
      {t('workshopPage.button')}
    </a>
    <Link to='/catering' className='btn-primary uppercase w-full sm:w-auto lg:flex-1 text-sm sm:text-lg lg:text-sm tracking-wider lg:whitespace-nowrap'>
      {t('catering.request')}
    </Link>
  </div>
);

const Workshop = () => {
  const { t } = useLanguage();
  const features = t('workshopPage.features');

  return (
    <section className='relative z-10 section-padding overflow-hidden'>
      <img className='absolute top-0 right-0 opacity-60 -z-10' src='/gradient.png' alt='light' />
      <div className='h-0 w-[40rem] absolute top-[20%] right-[-5%] shadow-[0_0_900px_20px_#e99b63] -rotate-[30deg]'></div>

      <div className='page-container'>
        <div className='page-header'>
          <h1 className='page-heading'>{t('workshopPage.title')}</h1>
          <div className='flex justify-center mt-6'>
            <div className='gradient-badge'>
              <div className='gradient-badge-inner'>
                <i className='bx bx-sushi' aria-hidden />
                {t('workshopPage.badge')}
              </div>
            </div>
          </div>
          <p className='mt-6 section-kicker text-gray-300'>{t('workshopPage.description')}</p>
          <div className='mt-8'>
            <a
              href='https://gofest.in/niZZiu'
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center justify-center border border-[#a7a7a7] py-2.5 px-6 rounded-full text-sm sm:text-lg font-medium tracking-wider transition-all duration-300 hover:bg-[#a7a7a7] uppercase'
            >
              {t('workshopPage.button')}
            </a>
          </div>
        </div>

        <div className='mt-16 grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12 items-start'>
          <div className='relative flex justify-center'>
            <div className='absolute inset-0 z-[-1] bg-gradient-to-r from-[#656565] to-[#e99b63] shadow-[0_0_15px_rgba(255,255,255,0.4)] rounded-full blur-2xl opacity-50'></div>
            <img
              className='w-full max-h-[500px] object-contain rounded-[40px] max-w-xs sm:max-w-sm lg:max-w-md'
              src='/workshop.webp'
              alt='Sushi Live'
            />
          </div>

          <div className='lg:col-span-2 max-w-2xl lg:max-w-none'>
            <p className='body-copy'>{t('workshopPage.paragraph1')}</p>
            <h2 className='mt-8 text-2xl sm:text-3xl font-semibold text-white'>{t('workshopPage.subtitle1')}</h2>
            <dl className='mt-5 space-y-3 text-base leading-7 text-white'>
              {features.map((feature) => (
                <div key={feature} className='flex items-start space-x-3'>
                  <i className='bx bx-check-double text-gray-500 text-xl flex-shrink-0 mt-0.5'></i>
                  <dd>{feature}</dd>
                </div>
              ))}
            </dl>
            <div className='content-stack mt-6'>
              <p className='body-copy'>{t('workshopPage.paragraph2')}</p>
              <p className='body-copy'>{t('workshopPage.paragraph3')}</p>
            </div>
          </div>
        </div>

        <div className='mt-16 grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12 items-start'>
          <div className='lg:col-span-2 max-w-2xl lg:max-w-none lg:order-1 order-2'>
            <h2 className='text-2xl sm:text-3xl font-semibold text-white'>{t('workshopPage.subtitle2')}</h2>
            <div className='content-stack mt-6'>
              <p className='body-copy'>{t('workshopPage.paragraph4')}</p>
              <p className='body-copy'>{t('workshopPage.paragraph5')}</p>
              <p className='body-copy'>{t('workshopPage.paragraph6')}</p>
              <p className='body-copy'>{t('workshopPage.paragraph7')}</p>
              <p className='body-copy'>{t('workshopPage.paragraph8')}</p>
              <p className='body-copy'>{t('workshopPage.paragraph9')}</p>
              <p className='body-copy'>{t('workshopPage.paragraph10')}</p>
              <p className='body-copy'>{t('workshopPage.paragraph11')}</p>
            </div>
          </div>
          <div className='relative flex justify-center order-1 lg:order-2'>
            <div className='absolute inset-0 z-[-1] bg-gradient-to-r from-[#656565] to-[#e99b63] shadow-[0_0_15px_rgba(255,255,255,0.4)] rounded-full blur-2xl opacity-50'></div>
            <img
              className='w-full max-h-[560px] object-contain rounded-[40px] max-w-xs sm:max-w-sm lg:max-w-md'
              src='/Live_sushi.png'
              alt='Sushi Live'
            />
          </div>
        </div>

        <div className='mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 max-w-5xl'>
          <div>
            <h2 className='text-2xl sm:text-3xl font-semibold text-white'>{t('workshopPage.subtitle3')}</h2>
            <p className='body-copy mt-4'>{t('workshopPage.paragraph12')}</p>
            <WorkshopCtas
              t={t}
              className='mt-8 hidden lg:flex flex-row items-stretch gap-4'
            />
          </div>
          <div>
            <h2 className='text-2xl sm:text-3xl font-semibold text-white'>{t('workshopPage.subtitle4')}</h2>
            <div className='content-stack mt-4'>
              <p className='body-copy'>{t('workshopPage.paragraph13')}</p>
              <p className='body-copy'>{t('workshopPage.paragraph14')}</p>
              <p className='body-copy'>{t('workshopPage.paragraph15')}</p>
            </div>
            <WorkshopCtas
              t={t}
              className='mt-8 flex flex-col items-stretch sm:items-center gap-4 lg:hidden'
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Workshop;
