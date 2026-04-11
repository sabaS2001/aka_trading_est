import { Fragment, useEffect } from "react";
import NavBarDark from "../../components/navbarDark/navbarDark";
import Footer from "../../components/footer/footer";
import "bootstrap";
import styles from "./careers.module.scss";
import useScrollAnimation from "../../../frontend/hooks/useScrollAnimation";
import JobAccordin from "../../components/jobAccordin/jobAccordin";
import CareerForm from "../../components/forms/careerForm";
import Sending from "../../components/modals/sending";
import Error from "../../components/modals/error";
import Success from "../../components/modals/success";  

function Career() {

  useEffect(() => {
    document.title = "Careers";
  }, []);

  useScrollAnimation();

  return (
    <Fragment>
      <NavBarDark />
      <main className={styles.career_page}>
        <section className="mb-5 mx-auto">

          {/* Career Text */}
          <div className={`pb-5 scroll-section ${styles.careerText}`}>
            <p className="text-center" style={{ color: "#153A69" }}>
              Interested in Becoming Part of the <br />
              AKA Trading Est. Team?
            </p>
          </div>

          <div className="row mt-5 mx-0 justify-content-center">
            {/* First Column: Available Vacancies */}
          <JobAccordin />

            {/* Second Column: Careers Form */}
            <CareerForm />
          </div>
        </section>

        {/* Sending Modal */}
        <Sending/>

        {/* Error Modal */}
        <Error/>

        {/* Successful Modal */}
        <Success/>

      </main>
      <Footer />
    </Fragment>
  );
}

export default Career;
