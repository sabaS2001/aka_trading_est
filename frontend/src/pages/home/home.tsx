import { Fragment, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/navbar/navbar";
import Footer from "../../components/footer/footer";
import Seo from "../../components/seo/seo";
import styles from "./home.module.scss";
import useScrollAnimation from "../../../hooks/useScrollAnimation";
import { getContentSection, type ContentSection } from "../../services/contentService";

const services = [
  {
    photo: "/assets/images/Items/construction/sealents/sealants.jpg",
    title: "Construction Materials",
    description: "Sealants, adhesives, and building chemicals from leading global manufacturers.",
    categorySlug: "construction-materials",
  },
  {
    photo: "/assets/images/others/woodDecorSwatches.webp",
    title: "Wood Industry Supplies",
    description: "High-grade boards, laminates, and edgebanding for furniture and joinery.",
    categorySlug: "wood-industry-suppliers",
  },
  {
    photo: "/assets/images/products/test.jpg",
    title: "Building Cladding Materials",
    description: "Weather-resistant HPL cladding systems backed by a 10-year warranty.",
    categorySlug: "building-cladding-materials",
  },
];

function Home() {
  useScrollAnimation();

  // Hero/About/Service text and images are editable in the admin's Site
  // Content page; each falls back to the copy below if not set yet.
  const [heroContent, setHeroContent] = useState<ContentSection | null>(null);
  const [aboutContent, setAboutContent] = useState<ContentSection | null>(null);
  const [serviceContent, setServiceContent] = useState<(ContentSection | null)[]>([
    null,
    null,
    null,
  ]);
  useEffect(() => {
    getContentSection("home-hero").then(setHeroContent);
    getContentSection("home-about").then(setAboutContent);
    Promise.all([
      getContentSection("home-service-1"),
      getContentSection("home-service-2"),
      getContentSection("home-service-3"),
    ]).then(setServiceContent);
  }, []);

  return (
    <Fragment>
      <Seo
        title="AKA Trading Est."
        description="Leading provider of construction materials, wood industry supplies, and building cladding solutions in Amman, Jordan since 1988."
        path="/"
      />
      <Navbar transparent />

      {/* <!-- Hero --> */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <div className="container h-100">
          <div className={`row h-100 align-items-center ${styles.heroRow}`}>
            <div className="col-lg-7">
              <h1 className={styles.heroTitle}>
                {heroContent?.title || (
                  <>Engineering Vision,<br />Building Reality</>
                )}
              </h1>
              <p className={styles.heroLead}>
                {heroContent?.subtitle ||
                  "AKA Trading Est. delivers construction materials, wood industry supplies, and building cladding solutions to contractors, architects, and developers across the Middle East."}
              </p>
              <div className={styles.heroActions}>
                <Link to="/products/" className="btn-aka btn-aka-accent">
                  Explore Products
                </Link>
                <Link to="/contact/" className="btn-aka btn-aka-outline-light">
                  Get In Touch
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <!-- About Us Section --> */}
      <section className={`${styles.aboutUs} scroll-section`}>
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6 order-2 order-lg-1">
              <span className="eyebrow">Who Are We?</span>
              <h2 className={styles.sectionTitle}>{aboutContent?.title || "AKA Trading Est."}</h2>
              {aboutContent?.body ? (
                aboutContent.body
                  .split("\n\n")
                  .map((paragraph, i) => (
                    <p className="lead" key={i}>
                      {paragraph}
                    </p>
                  ))
              ) : (
                <>
                  <p className="lead">
                    AKA is a leading provider of innovative construction and building
                    materials, established in 1988 in Amman, Jordan. With over two
                    decades of experience, the company specializes in introducing
                    cutting-edge technologies to the Middle East market, focusing on
                    construction materials, wood industry supplies, and building
                    cladding solutions.
                  </p>
                  <p className="lead">
                    AKA serves a diverse clientele, including contractors, architects,
                    developers, and homeowners, delivering high-quality products that
                    enhance durability, sustainability, and aesthetic appeal in
                    construction projects.
                  </p>
                </>
              )}
              <Link to="/about/" className="btn-aka btn-aka-outline">
                Explore More
              </Link>
            </div>
            <div className="col-lg-6 order-1 order-lg-2">
              <div className={styles.aboutImageWrap}>
                <img
                  src={aboutContent?.image || "../assets/images/others/akaBuilding.jpg"}
                  alt="AKA Trading Est headquarters"
                  className={styles.aboutImage}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <!-- Service Section --> */}
      <section className={`${styles.services} scroll-section`}>
        <div className="container">
          <div className="section-heading center">
            <span className="eyebrow">What We Offer</span>
            <h2>Our Services</h2>
          </div>
          <div className="row g-4">
            {services.map((service, i) => {
              const override = serviceContent[i];
              const photo = override?.image || service.photo;
              const title = override?.title || service.title;
              const description = override?.body || service.description;
              return (
                <div className="col-md-4" key={service.title}>
                  <div className={`card-aka hoverable ${styles.serviceCard}`}>
                    <div className={styles.serviceCardPhoto}>
                      <img src={photo} alt={title} />
                    </div>
                    <div className={styles.serviceCardBody}>
                      <h5>{title}</h5>
                      <p>{description}</p>
                      <Link to={`/products/${service.categorySlug}/`} className={styles.cardLink}>
                        View More <span>&rarr;</span>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* <!-- Our Work Section (References) --> */}
      {/* <section className={`${styles.work} scroll-section`}>
        <div className="container">
          <div className="section-heading center">
            <span className="eyebrow">Our Portfolio</span>
            <h2>Our Cladding Work Showcase</h2>
            <p className="lead">
              Explore our portfolio of HPL cladding projects, where we've
              transformed homes and businesses with weather-resistant exterior
              doors. From vibrant color selections to long-lasting protection,
              each installation reflects our commitment to quality and style.
              Backed by our 10-year warranty, these projects stand the test of
              time.
            </p>
          </div>
          <div className="row g-4">
            <div className="col-md-6">
              <div className={`card-aka hoverable ${styles.workCard}`}>
                <img
                  className={styles.workImage}
                  src="../assets/images/others/cladding.jpg"
                  alt="AKA building cladding installation"
                />
                <div className={styles.workBody}>
                  <span className="eyebrow">References</span>
                  <h3>AKA Building Cladding</h3>
                  <p>
                    Exclusive HPL colors for cladding: Choose from 12+ shades
                    backed by a 10-year warranty.
                  </p>
                  <Link to="/reference/" className="btn-aka btn-aka-outline">
                    View More
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className={`card-aka hoverable ${styles.workCard}`}>
                <img
                  className={styles.workImage}
                  src="../assets/images/others/secondCladding.jpg"
                  alt="AKA building cladding installation"
                />
                <div className={styles.workBody}>
                  <span className="eyebrow">References</span>
                  <h3>AKA Building Cladding</h3>
                  <p>
                    Transform your home with HPL cladding – over 12 colors
                    available, guaranteed for 10 years.
                  </p>
                  <Link to="/reference/" className="btn-aka btn-aka-outline">
                    View More
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* <!-- Location Section --> */}
      <section className={`${styles.location} scroll-section`}>
        <div className="container">
          <div className="section-heading center">
            <span className="eyebrow">Find Us</span>
            <h2>Our Location</h2>
          </div>
          <div className={styles.locationEmbed}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3387.3851235726975!2d35.91334049999999!3d31.8961319!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151ca7aeb6689be5%3A0xff926844807a76d8!2sAKA%20Trading%20Est!5e0!3m2!1sen!2sjo!4v1763206679123!5m2!1sen!2sjo"
              title="AKA Trading Est location"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      <Footer />
    </Fragment>
  );
}

export default Home;
