import { Fragment, useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import Navbar from "../../components/navbar/navbar";
import Footer from "../../components/footer/footer";
import Seo from "../../components/seo/seo";
import Loader from "../../components/loader/loader";
import styles from "./newsDetail.module.scss";
import useScrollAnimation from "../../../hooks/useScrollAnimation";
import { getAllNewsOrFallback, type NewsArticle } from "../../services/newsService";

function NewsDetail() {
  useScrollAnimation();
  const { id } = useParams();

  const [newsData, setNewsData] = useState<NewsArticle[] | null>(null);
  useEffect(() => {
    getAllNewsOrFallback().then(setNewsData);
  }, []);

  if (!newsData) return <Loader />;

  const item = newsData.find((n) => n.id === id);

  if (!item) return <Navigate to="/news/" replace />;

  const related = newsData.filter((n) => n.id !== item.id).slice(0, 2);

  return (
    <Fragment>
      <Seo
        title={item.title}
        description={item.description}
        path={`/news/${item.id}`}
      />
      <Navbar />
      <main className={styles.detail_page}>
        <section className={`${styles.content} scroll-section`}>
          <div className="container">
            <Link to="/news/" className={styles.backLink}>
              &larr; Back to News
            </Link>
            <div className={styles.date}>
              <span className={styles.date_num}>{item.date_num}</span>
              <hr className={styles.line} />
              <span className={styles.date_year}>{item.date_year}</span>
            </div>
            <h1 className={styles.heading}>{item.title}</h1>
            <div className={styles.imageWrap}>
              <img src={item.imageSrc} alt={item.imageAlt} />
            </div>
            <p className={styles.body_text}>{item.description}</p>

            <div className={`d-flex flex-row ${styles.socialIcons}`}>
              <span>Share:</span>
              <a
                target="_blank"
                rel="noreferrer"
                href="https://www.facebook.com/AkaTrading/"
                aria-label="Share on Facebook"
              >
                <img src="/assets/images/icons/facebook.png" alt="AKA Trading Est Facebook" />
              </a>
              <a
                target="_blank"
                rel="noreferrer"
                href="https://www.instagram.com/aka_trading_jordan/"
                aria-label="Share on Instagram"
              >
                <img src="/assets/images/icons/instagram.png" alt="AKA Trading Est Instagram" />
              </a>
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <section className={`${styles.related} scroll-section`}>
            <div className="container">
              <div className="section-heading center">
                <span className="eyebrow">Keep Reading</span>
                <h2>More News</h2>
              </div>
              <div className="row g-4">
                {related.map((n) => (
                  <div className="col-md-6" key={n.id}>
                    <Link to={`/news/${n.id}`} className={`card-aka hoverable ${styles.relatedCard}`}>
                      <div className={styles.relatedImageWrap}>
                        <img src={n.imageSrc} alt={n.imageAlt} />
                      </div>
                      <div className={styles.relatedBody}>
                        <h3>{n.title}</h3>
                        <span className={styles.readMore}>
                          Read More <span>&rarr;</span>
                        </span>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </Fragment>
  );
}

export default NewsDetail;
