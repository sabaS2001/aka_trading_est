import { Fragment, useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import Navbar from "../../components/navbar/navbar";
import Footer from "../../components/footer/footer";
import Seo from "../../components/seo/seo";
import Loader from "../../components/loader/loader";
import styles from "./referenceDetail.module.scss";
import useScrollAnimation from "../../../hooks/useScrollAnimation";
import { getAllReferencesOrFallback, type ReferenceArticle } from "../../services/referenceService";

function ReferenceDetail() {
  useScrollAnimation();
  const { id } = useParams();

  const [referenceData, setReferenceData] = useState<ReferenceArticle[] | null>(null);
  useEffect(() => {
    getAllReferencesOrFallback().then(setReferenceData);
  }, []);

  if (!referenceData) return <Loader />;

  const item = referenceData.find((r) => r.id === id);

  if (!item) return <Navigate to="/reference/" replace />;

  const related = referenceData.filter((r) => r.id !== item.id).slice(0, 3);

  return (
    <Fragment>
      <Seo
        title={item.title}
        description={item.description}
        path={`/reference/${item.id}`}
      />
      <Navbar />
      <main className={styles.detail_page}>
        <section className={`${styles.content} scroll-section`}>
          <div className="container">
            <Link to="/reference/" className={styles.backLink}>
              &larr; Back to References
            </Link>
            <div className="row g-5 align-items-start">
              <div className="col-lg-7">
                <div className={styles.imageWrap}>
                  <img src={item.imageSrc} alt={item.imageAlt} />
                </div>
              </div>
              <div className="col-lg-5">
                <span className="eyebrow">{item.category}</span>
                <h1 className={styles.heading}>{item.title}</h1>
                <p className="lead">{item.description}</p>
                <Link to="/contact/" className="btn-aka btn-aka-primary">
                  Inquire About This Project
                </Link>
              </div>
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <section className={`${styles.related} scroll-section`}>
            <div className="container">
              <div className="section-heading center">
                <span className="eyebrow">Keep Exploring</span>
                <h2>More Projects</h2>
              </div>
              <div className="row g-4">
                {related.map((r) => (
                  <div className="col-md-4" key={r.id}>
                    <Link to={`/reference/${r.id}`} className={`card-aka hoverable ${styles.relatedCard}`}>
                      <div className={styles.relatedImageWrap}>
                        <img src={r.imageSrc} alt={r.imageAlt} />
                      </div>
                      <div className={styles.relatedBody}>
                        <h3>{r.title}</h3>
                        <span className={styles.readMore}>
                          View Project <span>&rarr;</span>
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

export default ReferenceDetail;
