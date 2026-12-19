import { Fragment, useEffect, useState } from "react";
import Footer from "../../components/footer/footer";
import styles from "./contact.module.scss";
import Navbar from "../../components/navbar/navbar";
import Seo from "../../components/seo/seo";
import useScrollAnimation from "../../../hooks/useScrollAnimation";
import ContactForm from "../../components/forms/contactForm";
import { getContentSection, type ContentSection } from "../../services/contentService";

const contactInfo = [
  {
    icon: "/assets/images/icons/phone.svg",
    alt: "Phone icon",
    label: "Call Us",
    value: "+962 6 420 2240",
    href: "tel:+96264202240",
  },
  {
    icon: "/assets/images/icons/phone.svg",
    alt: "Phone icon",
    label: "Call Us",
    value: "+962 798 006 522",
    href: "tel:+962798006522",
  },
  {
    icon: "/assets/images/icons/phone.svg",
    alt: "Phone icon",
    label: "Call Us",
    value: "+962 790 040 967",
    href: "tel:+962790040967",
  },
  {
    icon: "/assets/images/icons/mail.svg",
    alt: "Email icon",
    label: "Email Us",
    value: "info@aka-trading.com",
    href: "mailto:info@aka-trading.com",
  },
  {
    icon: "/assets/images/icons/location.svg",
    alt: "Location icon",
    label: "Visit Us",
    value: "Abu Bakr Al-Siddeeq St 172, Amman, Jordan",
    href: "https://www.google.com/maps?q=AKA+Trading+Est+Amman",
  },
];

function Contact() {
  useScrollAnimation();

  // Hero text is editable in the admin's Site Content page; falls back to
  // the copy below if that section isn't set yet.
  const [heroContent, setHeroContent] = useState<ContentSection | null>(null);
  useEffect(() => {
    getContentSection("contact-hero").then(setHeroContent);
  }, []);

  return (
    <Fragment>
      <Seo
        title="Contact Us"
        description="Get in touch with AKA Trading Est. in Amman, Jordan — call, email, or visit us to discuss construction materials, wood supplies, and building cladding solutions."
        path="/contact"
      />
      {/* Navigation Bar */}
      <Navbar transparent />
      {/* Main Layout  */}

      <main className={styles.contact_page}>
        {/* <!-- Banner Section --> */}
        <section className={styles.banner}>
          <div className={styles.bannerOverlay} />
          <div className={`container ${styles.bannerContent}`}>
            <h1 className="text-white">{heroContent?.title || "Get In Touch With Us!"}</h1>
            <p className={styles.bannerLead}>
              {heroContent?.subtitle ||
                "Have a question? Don't hesitate to contact us — we're always happy to help!"}
            </p>
          </div>
        </section>

        {/* <!-- Contact Info Section --> */}
        <section className={`container scroll-section ${styles.second_section}`}>
          <div className="row g-4">
            {contactInfo.map((item) => (
              <div className="col-12 col-md-4" key={item.value}>
                <a
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                  className={`card-aka hoverable ${styles.infoCard}`}
                >
                  <img src={item.icon} alt={item.alt} width="40" />
                  <span className={styles.infoLabel}>{item.label}</span>
                  <span className={styles.infoValue}>{item.value}</span>
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* <!-- Form & Map Section --> */}
        <section className={`container ${styles.first_section}`}>
          <div className="row g-5 align-items-stretch">
            {/* <!-- Form Column --> */}
            <ContactForm />

            {/* <!-- Map Column --> */}
            <div className="col-12 col-lg-6 scroll-section slide-in-right">
              <h2 className={styles.subtitle}>Our Location</h2>
              <div className={styles.locationID}>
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
          </div>
        </section>
      </main>
      {/* Footer */}
      <Footer />
    </Fragment>
  );
}

export default Contact;
