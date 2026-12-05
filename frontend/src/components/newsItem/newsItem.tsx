import { Link } from "react-router-dom";
import styles from './newsItem.module.scss';

interface NewsItemProps {
  id: string;
  date_num: string;
  date_year: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  imageLeft?: boolean; // controls if image is on left or right
}

function NewsItem({
  id,
  date_num,
  date_year,
  title,
  description,
  imageSrc,
  imageAlt,
  imageLeft = false,
}: NewsItemProps) {
  return (
    <article className={`card-aka ${styles.news_items}`}>
      <div className="row g-0 align-items-stretch">

        {/* If imageLeft, show image first */}
        {imageLeft && (
          <Link to={`/news/${id}`} className="col-12 col-md-5">
            <div className={styles.imageWrap}>
              <img src={imageSrc} alt={imageAlt} />
            </div>
          </Link>
        )}

        {/* Text Column */}
        <div className="col-12 col-md-7">
          <div className={styles.body}>
            <div className={styles.date}>
              <span className={styles.date_num}>{date_num}</span>
              <hr className={styles.line} />
              <span className={styles.date_year}>{date_year}</span>
            </div>
            <Link to={`/news/${id}`} className={styles.titleLink}>
              <h2>{title}</h2>
            </Link>
            <p>{description}</p>
            <Link to={`/news/${id}`} className={styles.readMore}>
              Read More <span>&rarr;</span>
            </Link>
            <div className={`d-flex flex-row ${styles.socialIcons}`}>
              <a
                className="text-decoration-none"
                target="_blank"
                rel="noreferrer"
                href="https://www.facebook.com/AkaTrading/"
                aria-label="Share on Facebook"
              >
                <img
                  src="../assets/images/icons/facebook.png"
                  alt="AKA Trading Est Facebook"
                />
              </a>
              <a
                className="text-decoration-none"
                target="_blank"
                rel="noreferrer"
                href="https://www.instagram.com/aka_trading_jordan/"
                aria-label="Share on Instagram"
              >
                <img
                  src="../assets/images/icons/instagram.png"
                  alt="AKA Trading Est Instagram"
                />
              </a>
            </div>
          </div>
        </div>

        {/* If not imageLeft, show image on right */}
        {!imageLeft && (
          <Link to={`/news/${id}`} className="col-12 col-md-5">
            <div className={styles.imageWrap}>
              <img src={imageSrc} alt={imageAlt} />
            </div>
          </Link>
        )}

      </div>
    </article>
  );
}

export default NewsItem;
