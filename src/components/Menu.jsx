import allergen from '../assets/Allergens.pdf';
import { useLanguage } from '../i18n/useLanguage';

const MENU_IMAGES = [
  '/page1.webp',
  '/page2.webp',
  '/page3.webp',
  '/page4.webp',
  '/page5.webp',
  '/page6.webp',
  '/page7.webp',
  '/page8.webp',
  '/page9.webp',
  '/page10.webp',
  '/page11.webp',
];

const Menu = () => {
  const { t } = useLanguage();

  return (
    <section className='relative z-10 overflow-hidden'>
      <img className='absolute top-0 right-0 opacity-60 -z-10' src='/gradient.png' alt='light' />
      <div className='h-0 w-[40rem] absolute top-[20%] right-[-5%] shadow-[0_0_900px_20px_#e99b63] -rotate-[30deg]'></div>

      <div className='page-container pt-10 lg:pt-16'>
        <div className='page-header'>
          <h1 className='page-heading'>{t('menuPage.title')}</h1>
          <p className='mt-6 section-kicker text-gray-300'>{t('menuPage.description')}</p>

          <div className='mt-8 flex flex-wrap justify-center items-center gap-4 sm:gap-6'>
            <a href='https://rendeles.sushibarsiofok.com/rendeles' className='btn-primary'>
              {t('menuPage.orderNow')} <i className='bx bx-right-arrow-alt' aria-hidden />
            </a>

            <button
              type='button'
              onClick={() => window.open(allergen, '_blank')}
              className='btn-ghost text-sm'
            >
              {t('menuPage.allergens')} <span aria-hidden='true'>→</span>
            </button>
          </div>
        </div>

        <div className='mx-auto mt-12 mb-16 max-w-5xl overflow-hidden rounded-lg'>
          {MENU_IMAGES.map((src, index) => (
            <img
              key={src}
              src={src}
              alt={`${t('menuPage.pageAlt')} ${index + 1}.`}
              width={1400}
              sizes='(max-width: 768px) 100vw, min(1024px, 100vw)'
              loading={index === 0 ? 'eager' : 'lazy'}
              fetchPriority={index === 0 ? 'high' : 'low'}
              decoding='async'
              className='w-full h-auto block'
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
