import { Fragment } from 'react';
import style from './productBanner.module.scss';

interface ProductsBannerProps {
  backgroundImage?: string;
  title?: string;
}

function ProductsBanner({ backgroundImage, title }: ProductsBannerProps) {
  return (
    <Fragment>
      <section
        className={style.products_banner}
        style={{backgroundImage: `url(${backgroundImage})` }}
      >
        <div className={style.banner_content}>
          <h1 className={style.banner_title}>{title}</h1>
        </div>
      </section>
    </Fragment>
  );
}

export default ProductsBanner;