import { Fragment, useEffect } from "react";
import Navbar from "../../components/navbar/navbar";
import Footer from "../../components/footer/footer";
import useScrollAnimation from "../../../hooks/useScrollAnimation";
import CareerForm from "../../components/forms/careerForm";
import styles from "./careers.module.scss";

function Career() {
  useEffect(() => {
    document.title = "Careers";
  }, []);

  useScrollAnimation();

  return (
    <Fragment>
      <Navbar transparent />
      <main className={styles.career_page}>
        {/* Banner Section */}
        <div className={styles.banner}>
          <div className="container">
            <h1 className="text-white">Careers</h1>
            <p className={styles.bannerLead}>
              Interested in becoming part of the AKA Trading Est. team? We're
              always looking for talented people to help us build what's next.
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
