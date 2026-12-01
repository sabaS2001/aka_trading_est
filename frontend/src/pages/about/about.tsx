import { Fragment, useEffect } from "react";
import { Link } from "react-router-dom";
import PartnershipCarousel from "../../components/partnershipCarousel/partnershipCarousel";
import Navbar from "../../components/navbar/navbar";
import Footer from "../../components/footer/footer";
import styles from './about.module.scss';
import useScrollAnimation from "../../../hooks/useScrollAnimation";

function About() {

  useEffect(() => {
    return () => {
      document.title = 'About Us';
    };
  }, []);

  useScrollAnimation();

  return (
    <Fragment>
      <Navbar transparent />

      {/* <!-- Banner Section --> */}
      <div className={styles.banner}>
        <div className={styles.bannerOverlay} />
        <div className={`container ${styles.bannerText}`}>
          <h1 className="text-white">About Us</h1>
          <p className={styles.bannerLead}>
            Discover our mission, values, and the story that drives our commitment to excellence.
          </p>
        </div>
      </div>

      {/* <!-- About Us Section --> */}
      <section className={`${styles.value} scroll-section`}>
        <div className="container">
          <div className="row align-items-center g-5">

            {/* <!-- The Building Image --> */}
            <div className="col-lg-5 order-2 order-lg-1">
              <div className={styles.imageWrap}>
                <img
                  src={"/assets/images/team/firstPhoto.png"}
                  alt="AKA Trading Est founding team"
                  className={styles.image}
                />
              </div>
            </div>

            <div className="col-lg-7 order-1 order-lg-2">
              <span className="eyebrow">About Us</span>
              <h2 className={styles.featuretteHeading}>
                The Founding Vision of AKA Trading Est
              </h2>
              <p className="lead">
                AKA Trading Est was founded in 1982 by Abdel Kareem Abbas, whose entrepreneurial vision led him
                to harness technology for improving construction product quality. His primary motive was to deliver the
                best-quality, high-value products from top manufacturers to customers. To achieve this, he partnered with
                numerous companies producing cutting-edge solutions, including Everfast, Soudal, Jowat, and more.
              </p>
              <Link to="/contact" className="btn-aka btn-aka-outline">
                Explore More
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* <!-- Our Partnerships Section --> */}
      <section className={styles.partnerships}>
        <div className="container">
          <div className="section-heading center">
            <span className="eyebrow">Who We Work With</span>
            <h2>Our Partnerships</h2>
          </div>
          <PartnershipCarousel />
        </div>
      </section>

      {/* <!-- Video Section --> */}
      {/* <section className={styles.videoSection}>
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className={styles.sectionVideo}
        >
          <source src="../assets/videos/eventVideo.mp4" type="video/mp4" />
        </video>
        <div className={styles.videoOverlay} />
      </section> */}

      {/* <!-- Value Section --> */}
      <section className={`${styles.value} scroll-section`}>
        <div className="container">
          <div className="row align-items-center g-5">

            <div className="col-lg-7">
              <span className="eyebrow">Our Values</span>
              <h2 className={styles.featuretteHeading}>
                AKA Trading Est: A Legacy of Excellence Since 1982
              </h2>
              <p className="lead">
                At AKA Trading, our rich heritage of experience since 1982 fosters a unique environment for
                highly qualified professionals. We empower them to deliver high-value products sourced from internationally
                recognized manufacturers worldwide. Our commitment extends to bonus services, including expert technical
                support and tailored solutions to your challenges. This creates a distinctive customer experience for our
                loyal clients, who trust AKA Trading as their reliable vendor for industry inputs and problem-solving.
              </p>
              <Link to="/contact" className="btn-aka btn-aka-outline">
                Explore More
              </Link>
            </div>

            {/* <!-- The Building Image --> */}
            <div className="col-lg-5">
              <div className={styles.imageWrap}>
                <img
                  src={"/assets/images/others/akaBuilding.jpg"}
                  alt="AKA Trading Est headquarters"
                  className={styles.image}
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* <!-- Our Services --> */}
      <section className={`${styles.services} scroll-section`}>
        <div className="container">
          <div className="section-heading center">
            <span className="eyebrow">Our Services</span>
            <h2>What We Provide</h2>
            <p className="lead">
              At AKA Trading, we specialize in delivering essential construction
              materials, reliable wood supplies for the industry, and premium AKA cladding solutions
              to support your building and renovation projects.
            </p>
          </div>

          <div className="row g-4">

            <div className="col-lg-4">
              <div className={`card-aka hoverable ${styles.serviceCard}`}>
                <div className={styles.serviceCardPhoto}>
                  <img
                    src={"/assets/images/Items/construction/sealents/sealants.jpg"}
                    alt="Construction Material"
                  />
                </div>
                <div className={styles.serviceCardBody}>
                  <h5>Construction Materials</h5>
                  <button
                    type="button"
                    className={styles.cardLink}
                    data-bs-toggle="modal"
                    data-bs-target="#constructionModal"
                  >
                    View Info <span>&rarr;</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className={`card-aka hoverable ${styles.serviceCard}`}>
                <div className={styles.serviceCardPhoto}>
                  <img
                    src={"/assets/images/others/woodDecorSwatches.webp"}
                    alt="Wood Industry"
                  />
                </div>
                <div className={styles.serviceCardBody}>
                  <h5>Wood Industry Suppliers</h5>
                  <button
                    type="button"
                    className={styles.cardLink}
                    data-bs-toggle="modal"
                    data-bs-target="#woodSupplierModal"
                  >
                    View Info <span>&rarr;</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className={`card-aka hoverable ${styles.serviceCard}`}>
                <div className={styles.serviceCardPhoto}>
                  <img
                    src={"/assets/images/products/test.jpg"}
                    alt="Building Cladding"
                  />
                </div>
                <div className={styles.serviceCardBody}>
                  <h5>Building Cladding Materials</h5>
                  <button
                    type="button"
                    className={styles.cardLink}
                    data-bs-toggle="modal"
                    data-bs-target="#buildingCladdingModal"
                  >
                    View Info <span>&rarr;</span>
                  </button>
                </div>
              </div>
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
          <div className={`modal-content ${styles.modalContent}`}>
            <div className="modal-header">
              <h2 className={`modal-title ${styles.modalTitle}`} id="constructionModalLabel">
                Construction Materials
              </h2>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <ul>
                <li className={styles.modalListItem}>
                  Supplies of all level of construction sealant for all around the loose applications.
                </li>
                <li className={styles.modalListItem}>
                  Waterproofing products proven of high performance and long durability.
                </li>
                <li className={styles.modalListItem}>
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
          <div className={`modal-content ${styles.modalContent}`}>
            <div className="modal-header">
              <h2 className={`modal-title ${styles.modalTitle}`} id="woodSupplierModalLabel">
                Wood Industry Supplier
              </h2>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <ul>
                <li className={styles.modalListItem}>
                  Include wood based panels for furniture production.
                </li>
                <li className={styles.modalListItem}>
                  Hardware accessories for furniture and kitchen manufacturing.
                </li>
                <li className={styles.modalListItem}>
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
          <div className={`modal-content ${styles.modalContent}`}>
            <div className="modal-header">
              <h2 className={`modal-title ${styles.modalTitle}`} id="buildingCladdingModalLabel">
                Building Cladding Materials
              </h2>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <ul>
                <li className={styles.modalListItem}>
                  Include highest quality of compact laminate with exterior application capability and UV resistance.
                </li>
                <li className={styles.modalListItem}>
                  Worktop for kitchen, table top subject to extreme loads, chemical, 100% stain & water resistance.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* <!-- Bottom Banner --> */}
      <div className={styles.bottomBanner}>
        <div className={styles.bottomBannerOverlay} />
        <div className={`container ${styles.bottomBannerContent}`}>
          <h2 className="text-white">Ready to Get Started?</h2>
          <p className="text-white">Contact us today to discuss your future project!</p>
          <Link to="/contact" className="btn-aka btn-aka-accent">
            Contact Us
          </Link>
        </div>
      </div>

      <Footer />
    </Fragment>
  );
}

export default About;
