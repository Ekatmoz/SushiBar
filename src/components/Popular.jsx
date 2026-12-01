import { getProducts } from './data';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/useLanguage';

const Popular = () => {
  const { lang, t } = useLanguage();
  const products = getProducts(lang);

  return (
    <section className='relative bg-[#25252d] z-10 section-padding'>
      <div className='page-container'>
        <h2 className='section-heading text-white'>{t('popular.title')}</h2>
        <div className='mt-10 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-5 xl:gap-x-8'>
          {products.map((product) => (
            <div key={product.id} className='group relative'>
              <img
                alt={product.imageAlt}
                src={product.image}
                decoding='async'
                className='aspect-square w-full rounded-md object-cover group-hover:opacity-75'
              />
              <div className='mt-4 flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-3'>
                <h3 className='text-sm text-gray-300 leading-5'>
                  <a href={product.href}>
                    <span aria-hidden='true' className='absolute inset-0' />
                    {product.name}
                  </a>
                </h3>
                <p className='text-sm font-medium text-gray-300 shrink-0'>{product.price}</p>
              </div>
              <p className='mt-1 text-sm leading-5 text-gray-500'>{product.description}</p>
            </div>
          ))}
        </div>
        <div className='section-actions'>
          <a href='https://rendeles.sushibarsiofok.com/rendeles' className='btn-primary'>
            {t('popular.orderNow')} <i className='bx bx-right-arrow-alt' aria-hidden />
          </a>

          <Link to='/menu' className='btn-ghost'>
            {t('popular.menu')}
            <span aria-hidden='true'>→</span>
          </Link>
        </div>
      </div>

      <div className='absolute bottom-0 left-0 right-0 z-[-1] h-full w-full bg-[url(/shape.webp)] bg-cover bg-center bg-no-repeat'></div>
    </section>
  );
};

export default Popular;
