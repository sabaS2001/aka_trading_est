import styles from './newsItem.module.scss';

interface NewsItemProps {
  date_num: string;
  date_year: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  imageLeft?: boolean; // controls if image is on left or right
}

function NewsItem({
  date_num,
  date_year,
  title,
  description,
  imageSrc,
  imageAlt,
  imageLeft = false,
}: NewsItemProps) {
  return (
    <div className={styles.news_items}>
      <div className="row align-items-center">

        {/* If imageLeft, show image first */}
        {imageLeft && (
          <div className="col-6">
            <img
              className={`w-100 ${styles.newsImage}`}
              src={imageSrc}
              alt={imageAlt}
            />
          </div>
        )}

        {/* Text Column */}
        <div className="col-6 px-3">
          <div className={`${styles.date} mb-4`}>
            <span className={styles.date_num}>{date_num}</span>
            <hr className={styles.line} />
            <span className={styles.date_year}>{date_year}</span>
          </div>
          <h2>{title}</h2>
          <p>{description}</p>
          <div className={`d-flex flex-row ${styles.socialIcons}`}>
            <a
              className="text-decoration-none"
              target="_blank"
              rel="noreferrer"
              href="https://www.facebook.com/AkaTrading/"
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
            >
              <img
                src="../assets/images/icons/instagram.png"
                alt="AKA Trading Est Instagram"
              />
            </a>
          </div>
        </div>

        {/* If not imageLeft, show image on right */}
        {!imageLeft && (
          <div className="col-6">
            <img
              className={`w-100 ${styles.newsImage}`}
              src={imageSrc}
              alt={imageAlt}
            />
          </div>
        )}

      </div>
    </div>
  );
}

export default NewsItem;