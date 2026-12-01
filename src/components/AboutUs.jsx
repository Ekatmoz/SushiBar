import { useLanguage } from '../i18n/useLanguage';

const AboutUs = () => {
  const { t } = useLanguage();
  const features = t('about.features');

  return (
    <section className='relative z-10 bg-gray-300 section-padding overflow-hidden'>
      <div className='page-container'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center'>
          <div>
            <h2 className='section-heading text-[#1A1A1F]'>{t('about.title')}</h2>
            <p className='mt-6 body-copy text-[#1A1A1F]'>{t('about.description')}</p>

            <dl className='mt-6 space-y-4 text-base leading-7 text-gray-900'>
              {features.map((feature) => (
                <div key={feature} className='flex items-start space-x-3'>
                  <i className='bx bx-check-double text-gray-500 text-xl flex-shrink-0 mt-0.5'></i>
                  <dd>{feature}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className='relative w-full max-w-lg mx-auto lg:ml-auto lg:mr-0 min-h-[18rem] sm:min-h-[22rem]'>
            <img
              alt='Nami Sushi & Wok Bar'
              src='/Sushi-bar_001.webp'
              decoding='async'
              fetchPriority='high'
              className='relative z-20 w-[72%] max-w-sm h-auto rounded-xl shadow-xl ring-1 ring-white/10'
            />
            <img
              src='/Sushi-bar_006.webp'
              alt='Our team'
              loading='lazy'
              decoding='async'
              className='absolute top-8 right-0 w-[62%] max-w-xs h-auto rounded-xl shadow-lg z-10'
            />
          </div>
        </div>
      </div>
      <div className='absolute bottom-0 z-[-1] h-full w-full bg-[url(/shape.webp)] bg-cover bg-center bg-no-repeat'></div>
    </section>
  );
};

export default AboutUs;
