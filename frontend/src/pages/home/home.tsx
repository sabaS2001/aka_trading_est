import { Fragment, useEffect } from "react";
import Navbar from "../../components/navbar/navbar";
import Footer from "../../components/footer/footer";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap/";
import styles from "./home.module.scss";
import useScrollAnimation from "../../../frontend/hooks/useScrollAnimation";

function Home() {
  useEffect(() => {
    return () => {
      document.title = "AKA Trading Est | Home";
    };
  }, []);

  useScrollAnimation();

  return (
    <Fragment>
      <Navbar />
      {/* <!-- Carousel --> */}
      <section
        id="myCarousel"
        className={styles.myCarousel}
        style={{ marginTop: 0, paddingTop: "0" }}
      >
        <div
          id="carouselExampleCaptions"
          className="carousel slide"
          data-bs-ride="carousel"
        >
          <div className="carousel-indicators">
            <button
              type="button"
              data-bs-target="#carouselExampleCaptions"
              data-bs-slide-to="0"
              className="active"
              aria-current="true"
              aria-label="Slide 1"
            ></button>
            <button
              type="button"
              data-bs-target="#carouselExampleCaptions"
              data-bs-slide-to="1"
              aria-label="Slide 2"
            ></button>
          </div>
          <div className="carousel-inner">
            <div className="carousel-item active" data-bs-interval="5000">
              <div className="container-fluid d-flex" id={styles.carouselItem1}>
                <div className="row w-100">
                  <div className="col-md-6 text-center d-flex flex-column align-items-center"></div>
                  <div className="col-md-6 d-flex flex-column align-items-end justify-content-center">
                    <div className="d-flex" id={styles.firstContainer}>
                      <img
                        src="../assets/images/others/heroLogo.svg"
                        alt="AKA Trading Est Logo"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="carousel-item" data-bs-interval="56000">
              <div className="container-fluid d-flex" id={styles.carouselItem2}>
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  id={styles.carouselVideo}
                  className="w-100"
                >
                  <source
                    src="../assets/videos/eventVideo.mp4"
                    type="video/mp4"
                  />
                </video>
              </div>
            </div>
          </div>
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide="prev"
          >
            <span
              className="carousel-control-prev-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide="next"
          >
            <span
              className="carousel-control-next-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </section>
      {/* <!-- End of Carousel --> */}
      {/* <!-- Horizontal Line --> */}
      <hr
        className="featurette-divider w-50 mx-auto my-5 py-2 scroll-section"
        id={styles.featuretteDivider}
      ></hr>
      {/* <!-- About Us Section --> */}
      <section className={`${styles.aboutUs} py-3 mt-5 scroll-section`}>
        <div className="row justify-content-center">
          <div className="col-md-4 d-flex flex-column align-items-start justify-content-center">
            <h5 className={`${styles.featuretteHeading} mb-2 fw-bold`}>
              Who Are We?
            </h5>
            <h1 className={`${styles.featuretteHeading} my-3 fw-bold`}>
              AKA Trading Est.
            </h1>
            <p className={styles.lead}>
              AKA is a leading provider of innovative construction and building
              materials, established in 1998 in Amman, Jordan. With over two
              decades of experience, the company specializes in introducing
              cutting-edge technologies to the Middle East market, focusing on
              construction materials, wood industry supplies, and building
              cladding solutions. AKA serves a diverse clientele, including
              contractors, architects, developers, and homeowners, delivering
              high-quality products that enhance durability, sustainability, and
              aesthetic appeal in construction projects.{" "}
            </p>
            <a className="text-decoration-none" id={styles.button}>
              <div className="d-flex flex-row ">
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
              src="../assets/images/others/akaBuilding.jpg"
              data-holder-rendered="true"
              style={{ width: "500px", height: "500px" }}
            />
          </div>
        </div>
      </section>
      {/* <!-- End of About Us --> */}
      {/* <!-- Horizontal Line --> */}
      <hr
        className="featurette-divider w-50 mx-auto my-5 py-2 scroll-section"
        id={styles.featuretteDivider}
      ></hr>
      {/* <!-- Service Section --> */}
      <section className={`${styles.services} scroll-section`}>
        <h1 className={`${styles.featuretteHeading} text-center my-5`}>
          Our Services
        </h1>
        <div className="container">
          {/* <!-- Three columns of text below the carousel --> */}
          <div className="row">
            <div className="col-lg-4 d-flex flex-column align-items-center ">
              <img
                className="mb-4"
                src="../assets/images/icons/ConstructionMaterial.png"
                alt="Generic placeholder image"
                width="200"
                height="200"
              />
              <h5 className={styles.h5}>Construction Materials</h5>
              <a className="text-decoration-none" id={styles.button}>
                <div className="d-flex flex-row ">
                  <span>View More</span>
                </div>
              </a>
            </div>
            <div className="col-lg-4 d-flex flex-column align-items-center">
              <img
                className="mb-4"
                src="../assets/images/icons/WoodIndustry.png"
                alt="Generic placeholder image"
                width="200"
                height="200"
              />
              <h5>Wood Industry Suppliers</h5>
              <a className="text-decoration-none" id={styles.button}>
                <div className="d-flex flex-row ">
                  <span>View More</span>
                </div>
              </a>
            </div>
            <div className="col-lg-4 d-flex flex-column align-items-center">
              <img
                className="mb-4"
                src="../assets/images/icons/BuildingCladding.png"
                alt="Generic placeholder image"
                width="200"
                height="200"
              />
              <h5>Building Cladding Materials</h5>
              <a className="text-decoration-none" id={styles.button}>
                <div className="d-flex flex-row ">
                  <span>View More</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
      {/* <!-- End of Service Section --> */}
      {/* <!-- horizontal line --> */}
      <hr
        className="featurette-divider w-50 mx-auto my-5 py-2 scroll-section"
        id={styles.featuretteDivider}
      ></hr>
      {/* <!-- Our Work Section --> */}
      <section className={`${styles.work} scroll-section`}>
        <h1 className={`${styles.featuretteHeading} text-center my-3`}>
          Our Cladding Work Showcase
        </h1>
        <div className={`${styles.para} my-4 py-3`}>
          <p className="text-center">
            Explore our portfolio of HPL cladding projects, where we've
            transformed homes and businesses with weather-resistant exterior
            doors. From vibrant color selections to long-lasting protection,
            each installation reflects our commitment to quality and style.
            Backed by our 10-year warranty, these projects stand the test of
            time.
          </p>
        </div>
        <div className="container">
          <div className="row align-items-md-stretch">
            <div className="col-md-6">
              <div
                className="h-auto bg-body-tertiary border rounded-3"
                id="{styles.box1}"
              >
                <img
                  className="rounded-3"
                  id={styles.images}
                  src="../assets/images/others/cladding.jpg"
                />
                <div className="p-5">
                  <h5>References</h5>
                  <h2>AKA Building Cladding</h2>
                  <hr
                    className="featurette-divider w-80 mx-auto my-2 py-2"
                    id={styles.featuretteDivider}
                  ></hr>
                  <p>
                    Exclusive HPL colors for cladding: Choose from 12+ shades
                    backed by a 10-year warranty.
                  </p>
                  <a
                    className="text-black text-decoration-none"
                    id={styles.button}
                    href="../reference.html"
                    target="_blank"
                  >
                    View More
                  </a>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div
                className="h-auto bg-body-tertiary border rounded-3"
                id="{styles.box1}"
              >
                <img
                  className="rounded-3 h-50"
                  id={styles.images}
                  src="../assets/images/others/secondCladding.jpg"
                  alt="Cladding Image"
                  style={{
                    width: "-webkit-fill-available",
                    height: "250px",
                    objectFit: "cover",
                  }}
                />
                <div className="p-5">
                  <h5>References</h5>
                  <h2>AKA Building Cladding</h2>
                  <hr
                    className="featurette-divider w-80 mx-auto my-2 py-2"
                    id={styles.featuretteDivider}
                  ></hr>
                  <p>
                    Transform your home with HPL cladding – over 12 colors
                    available, guaranteed for 10 years.
                  </p>
                  <a
                    className="text-black text-decoration-none"
                    id={styles.button}
                    href="./reference"
                    target="_blank"
                  >
                    View More{" "}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* <!-- End of Our Work Section --> */}

      <Footer />
    </Fragment>
  );
}

export default Home;
