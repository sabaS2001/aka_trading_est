import { Fragment, useEffect, useState } from "react";
import Navbar from "../../components/navbar/navbar";
import Footer from "../../components/footer/footer";
import Seo from "../../components/seo/seo";
import useScrollAnimation from "../../../hooks/useScrollAnimation";
import CareerForm from "../../components/forms/careerForm";
import styles from "./careers.module.scss";
import { getContentSection, type ContentSection } from "../../services/contentService";

function Career() {
  useScrollAnimation();

  // Hero text is editable in the admin's Site Content page; falls back to
  // the copy below if that section isn't set yet.
  const [heroContent, setHeroContent] = useState<ContentSection | null>(null);
  useEffect(() => {
    getContentSection("careers-hero").then(setHeroContent);
  }, []);

  return (
    <Fragment>
      <Seo
        title="Careers"
        description="Interested in becoming part of the AKA Trading Est. team? We're always looking for talented people to help us build what's next."
        path="/career"
      />
      <Navbar transparent />
      <main className={styles.career_page}>
        {/* Banner Section */}
        <div className={styles.banner}>
          <div className="container">
            <h1 className="text-white">{heroContent?.title || "Careers"}</h1>
            <p className={styles.bannerLead}>
              {heroContent?.subtitle ||
                "Interested in becoming part of the AKA Trading Est. team? We're always looking for talented people to help us build what's next."}
            </p>
          </div>
        </div>

        <section className={styles.formSection}>
          <div className="container">
            <div className="row justify-content-center">
              <CareerForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </Fragment>
  );
}

export default Career;
