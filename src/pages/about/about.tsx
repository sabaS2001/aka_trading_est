import { Fragment, useEffect } from "react";
import PartnershipCarousel from "../../components/partnershipCarousel/partnershipCarousel";
import NavBarDark from "../../components/navbarDark/navbarDark";
import Footer from "../../components/footer/footer";
import 'bootstrap';
import styles from './about.module.scss';
import useScrollAnimation from "../../../frontend/hooks/useScrollAnimation";

function About() {

  useEffect(() => {
    return () => {
      document.title = 'About Us';
    };
  }, []);

  useScrollAnimation();

  return (
    <Fragment>
      <NavBarDark />

      {/* <!-- Banner Section --> */}
      <div id={styles.banner} className="d-flex justify-content-center align-items-center">
        <div className={`${styles.text} mt-5 pt-5`}>
          <h1 className="text-white text-start">About Us</h1>
          <h5 className="text-white text-center">
            Discover our mission, values, and the story that drives our commitment to excellence.
          </h5>
        </div>
      </div>

      {/* <!-- About Us Section --> */}
      <section className={`${styles.value} py-3 my-5 mt-5 scroll-section`}>
        <div className="row justify-content-center">

          {/* <!-- The Building Image --> */}
          <div className="col-md-5 d-flex flex-column align-items-start justify-content-center">
            <img
              className="featurette-image img-fluid mx-auto"
              data-src="holder.js/500x500/auto"
              alt="500x500"
              src={"../assets/images/team/firstPhoto.png"}
              data-holder-rendered="true"
              style={{ width: '600px', height: '700px' }}
            />
          </div>

          <div className="col-md-4 d-flex flex-column align-items-start justify-content-center">
            <h5 className={`${styles.featuretteHeading} ${styles.dark}`}>About Us</h5>
            <h1 className={`${styles.featuretteHeading} py-2`}>
              The Founding Vision of AKA Trading Est
            </h1>
            <p className={`${styles.lead} lead`}>
              AKA Trading Est was founded in 1982 by Abdel Kareem Abbas, whose entrepreneurial vision led him
              to harness technology for improving construction product quality. His primary motive was to deliver the
              best-quality, high-value products from top manufacturers to customers. To achieve this, he partnered with
              numerous companies producing cutting-edge solutions, including Everfast, Soudal, Jowat, and more.
            </p>
            <a className="text-decoration-none" id={styles.button}>
              <div className="d-flex flex-row">
                <span>Explore More</span>
              </div>
            </a>
          </div>

        </div>
      </section>

      {/* <!-- Our Partnerships Section --> */}
      <section className="container" id={styles.partnerships}>
        <div className={`${styles.underline} m-3 p-3 w-50 mx-auto`}>
          <h1 className={`${styles.title} text-center`}>Our Partnerships</h1>
        </div>
        <PartnershipCarousel />
      </section>

      {/* <!-- Value Section --> */}
      <section className={`${styles.value} py-3 mt-5 scroll-section`}>
        <div className="row justify-content-center">

          <div className="col-md-4 d-flex flex-column align-items-start justify-content-center">
            <h5 className={`${styles.featuretteHeading} ${styles.dark}`}>Our Values</h5>
            <h1 className={`${styles.featuretteHeading} py-2`}>
              AKA Trading Est: A Legacy of Excellence Since 1982
            </h1>
            <p className={`${styles.lead} lead`}>
              At AKA Trading, our rich heritage of experience since 1982 fosters a unique environment for
              highly qualified professionals. We empower them to deliver high-value products sourced from internationally
              recognized manufacturers worldwide. Our commitment extends to bonus services, including expert technical
              support and tailored solutions to your challenges. This creates a distinctive customer experience for our
              loyal clients, who trust AKA Trading as their reliable vendor for industry inputs and problem-solving.
            </p>
            <a className="text-decoration-none" id={styles.button}>
              <div className="d-flex flex-row">
                <span>Explore More</span>
              </div>
            </a>
          </div>

          {/* <!-- The Building Image --> */}
          <div className="col-md-5 d-flex flex-column align-items-start justify-content-center">
            <img
              className="featurette-image img-fluid mx-auto"
              data-src="holder.js/500x500/auto"
              alt="500x500"
              src={"../assets/images/others/akaBuilding.jpg"}
              data-holder-rendered="true"
              style={{ width: '500px', height: '500px' }}
            />
          </div>

        </div>
      </section>

      {/* <!-- Our Services --> */}
      <section className={styles.services}>
        <div className={`${styles.underline} my-3 py-3`}>
          <h5 className={`${styles.featuretteHeading} ${styles.dark} py-2`}>Our Services</h5>
          <h1 className={`${styles.featuretteHeading} ${styles.light}`}>What We Provide</h1>
        </div>
        <div className="container">
          <p className={`${styles.para} lead text-center py-3`}>
            At AKA Trading, we specialize in delivering essential construction
            materials, reliable wood supplies for the industry, and premium AKA cladding solutions
            to support your building and renovation projects.
          </p>

          {/* <!-- Three columns of text below the carousel --> */}
          <div className="row my-5 py-2">

            <div className="col-lg-4 d-flex flex-column align-items-center">
              <img
                className="mb-4"
                src={"../assets/images/icons/ConstructionMaterial.png"}
                alt="Construction Material"
                width="200"
                height="200"
              />
              <h5>Construction Materials</h5>
              <a
                className="text-decoration-none"
                id={styles.button}
                data-bs-toggle="modal"
                data-bs-target="#constructionModal"
              >
                <div className="d-flex flex-row">
                  <span>View Info</span>
                </div>
              </a>
            </div>

            <div className="col-lg-4 d-flex flex-column align-items-center">
              <img
                className="mb-4"
                src={"../assets/images/icons/WoodIndustry.png"}
                alt="Wood Industry"
                width="200"
                height="200"
              />
              <h5>Wood Industry Suppliers</h5>
              <a
                className="text-decoration-none"
                id={styles.button}
                data-bs-toggle="modal"
                data-bs-target="#woodSupplierModal"
              >
                <div className="d-flex flex-row">
                  <span>View Info</span>
                </div>
              </a>
            </div>

            <div className="col-lg-4 d-flex flex-column align-items-center">
              <img
                className="mb-4"
                src={"../assets/images/icons/BuildingCladding.png"}
                alt="Building Cladding"
                width="200"
                height="200"
              />
              <h5>Building Cladding Materials</h5>
              <a
                className="text-decoration-none"
                id={styles.button}
                data-bs-toggle="modal"
                data-bs-target="#buildingCladdingModal"
              >
                <div className="d-flex flex-row">
                  <span>View Info</span>
                </div>
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* <!-- Modals --> */}

      {/* <!-- Construction Modal --> */}
      <div
        className="modal fade"
        id="constructionModal"
        role="dialog"
        aria-labelledby="constructionModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className={`modal-content ${styles.modal_content}`}>
            <div className="modal-header">
              <h2 className={`modal-title ${styles.modal_title}`} id="constructionModalLabel">
                Construction Materials
              </h2>
            </div>
            <div className="modal-body">
              <ul>
                <li className={`lh-base ${styles.modal_li}`}>
                  Supplies of all level of construction sealant for all around the loose applications.
                </li>
                <li className={`lh-base ${styles.modal_li}`}>
                  Waterproofing products proven of high performance and long durability.
                </li>
                <li className={`lh-base ${styles.modal_li}`}>
                  PU foam for all MCP applications and decoration.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* <!-- Wood Supplier Modal --> */}
      <div
        className="modal fade"
        id="woodSupplierModal"
        role="dialog"
        aria-labelledby="woodSupplierModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className={`modal-content ${styles.modal_content}`}>
            <div className="modal-header">
              <h2 className={`modal-title ${styles.modal_title}`} id="woodSupplierModalLabel">
                Wood Industry Supplier
              </h2>
            </div>
            <div className="modal-body">
              <ul>
                <li className={`lh-base ${styles.modal_li}`}>
                  Include wood based panels for furniture production.
                </li>
                <li className={`lh-base ${styles.modal_li}`}>
                  Hardware accessories for furniture and kitchen manufacturing.
                </li>
                <li className={`lh-base ${styles.modal_li}`}>
                  Adhesives servings all needs of wood industry.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* <!-- Building Cladding Modal --> */}
      <div
        className="modal fade"
        id="buildingCladdingModal"
        role="dialog"
        aria-labelledby="buildingCladdingModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className={`modal-content ${styles.modal_content}`}>
            <div className="modal-header">
              <h2 className={`modal-title ${styles.modal_title}`} id="buildingCladdingModalLabel">
                Building Cladding Materials
              </h2>
            </div>
            <div className="modal-body">
              <ul>
                <li className={`lh-base ${styles.modal_li}`}>
                  Include highest quality of compact laminate with exterior application capability and UV resistance.
                </li>
                <li className={`lh-base ${styles.modal_li}`}>
                  Worktop for kitchen, table top subject to extreme loads, chemical, 100% stain & water resistance.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* <!-- Bottom Banner --> */}
      <div id={styles.bottom_banner} className="d-flex justify-content-end">
        <div className={`text-start d-flex flex-column align-items-start`} id={styles.promoBtn}>
          <div>
            <h1 className="text-white">Ready to Get Started?</h1>
            <h5 className="text-white">Contact us today to discuss your future project!</h5>
          </div>
          <a href="../contact.html" className="btn" role="button" aria-pressed="true">
            Contact Us
          </a>
        </div>
      </div>

      <Footer />
    </Fragment>
  );
}

export default About;