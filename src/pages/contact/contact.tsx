import { Fragment, useEffect } from "react";
import Footer from "../../components/footer/footer";
import "bootstrap";
import styles from "./contact.module.scss";
import NavBarDark from "../../components/navbarDark/navbarDark";
import useScrollAnimation from "../../../frontend/hooks/useScrollAnimation";

function Contact() {
  useEffect(() => {
    document.title = "Contact Us";
  }, []);

  useScrollAnimation();

  return (
    <Fragment>
      {/* Navigation Bar */}
      <NavBarDark />
      {/* Main Layout  */}

      <main className={styles.contact_page}>
        {/* <!-- Blue Banner Section --> */}
        <section
          className={`container my-3 scroll-section ${styles.container_blue}`}
        >
          <div className="d-flex flex-column py-3 align-items-center justify-content-center">
            <h1>Partner With Us!</h1>
            <p>
              Crafting excellence: Your trusted source for construction
              materials and wood products.
            </p>
          </div>
        </section>

        {/* <!-- Contact Info Section --> */}
        <section
          className={`container my-5 scroll-section ${styles.second_section}`}
        >
          <div className={`mb-5 ${styles.title}`}>
            <h2>Contact Info</h2>
          </div>
          <div
            className="row justify-content-center text-start text-md-start"
            id={styles.icons}
          >
            {/* <!-- Phone Box --> */}
            <div className="col-12 col-md-4 mb-4 d-flex align-items-center">
              <div className={`${styles.icon} me-3`}>
                <img
                  src="../assets/images/icons/phone.svg"
                  alt="Phone Icon"
                  width="80"
                />
              </div>
              <div className="row">
                <span>+96264202240</span>
                <br />
                <span></span>
              </div>
            </div>

            {/* <!-- Email Box --> */}
            <div className="col-12 col-md-4 mb-4 d-flex align-items-center">
              <div className={`${styles.icon} me-3`}>
                <img
                  src="../assets/images/icons/mail.svg"
                  alt="Mail Icon"
                  width="80"
                />
              </div>
              <div className="row">
                <span>info@aka-trading.com</span>
              </div>
            </div>

            {/* <!-- Location Box --> */}
            <div className="col-12 col-md-4 mb-4 d-flex align-items-center">
              <div className={`${styles.icon} me-3`}>
                <img
                  src="../assets/images/icons/location.svg"
                  alt="Location Icon"
                  width="80"
                />
              </div>
              <div className="row">
                <span>Abu Bakr Al-Siddeeq St 172, Amman, Jordan</span>
              </div>
            </div>
          </div>
        </section>

        {/* <!-- Horizontal Line --> */}
        <hr className={styles.horizontal} />

        {/* <!-- Form & Map Section --> */}
        <section className={`container my-5 ${styles.first_section}`}>
          <div className="row justify-content-center align-items-center">
            {/* <!-- Form Column --> */}
            <div className="col-12 col-lg-6 mb-4 scroll-section slide-in-left">
              <div className={`${styles.form} px-2`} id={styles.message_form}>
                <form className="needs-validation" noValidate>
                  <h2>Let's Get In Touch</h2>

                  {/* <!-- Full Name --> */}
                  <div className="mb-4">
                    <label htmlFor="full_name" className="fs-5">
                      Full Name:
                    </label>
                    <input
                      type="text"
                      className="form-control mt-2"
                      id="full_name"
                      name="full_name"
                      required
                    />
                    <div className="invalid-feedback text-start px-3">
                      <h5>Invalid Full Name.</h5>
                    </div>
                  </div>

                  {/* <!-- Email --> */}
                  <div className="mb-4">
                    <label htmlFor="email" className="fs-5">
                      Email Address:
                    </label>
                    <input
                      type="email"
                      className="form-control mt-2"
                      id="email"
                      name="email"
                      required
                    />
                    <div className="invalid-feedback text-start px-3">
                      <h5>Invalid Email Address.</h5>
                    </div>
                  </div>

                  {/* <!-- Phone --> */}
                  <div className="mb-4">
                    <label htmlFor="phone_num" className="fs-5">
                      Phone Number:
                    </label>
                    <input
                      type="tel"
                      className="form-control mt-2"
                      id="phone_num"
                      name="phone_num"
                      required
                    />
                    <div className="invalid-feedback text-start px-3">
                      <h5>Invalid Phone Number.</h5>
                    </div>
                  </div>

                  {/* <!-- Company Name --> */}
                  <div className="mb-4">
                    <label htmlFor="company_name" className="fs-5">
                      Company Name:
                    </label>
                    <input
                      type="text"
                      className="form-control mt-2 fs-4"
                      id="company_name"
                      name="company_name"
                      required
                    />
                    <div className="invalid-feedback text-start px-3">
                      <h5>Invalid Company Name.</h5>
                    </div>
                  </div>

                  {/* <!-- Inquiry --> */}
                  <div className="mb-4">
                    <label htmlFor="inquiry" className="fs-5">
                      Inquiry:
                    </label>
                    <textarea
                      className="form-control mt-2 py-2 fs-4"
                      id="inquiry"
                      name="inquiry"
                      rows={6}
                      required
                    ></textarea>
                  </div>

                  <button type="submit">Submit Message</button>
                </form>
              </div>
            </div>

            {/* <!-- Map Column --> */}
            <div className="col-12 col-lg-6 scroll-section slide-in-right">
              <h2 className={styles.subtitle}>Our Location</h2>
              <div className="px-2" id={styles.locationID}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3387.3851235726975!2d35.91334049999999!3d31.8961319!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151ca7aeb6689be5%3A0xff926844807a76d8!2sAKA%20Trading%20Est!5e0!3m2!1sen!2sjo!4v1763206679123!5m2!1sen!2sjo"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </section>

        {/* <!-- Sending Modal --> */}
        <div
          className="modal fade"
          id="sendingModal"
          data-bs-backdrop="static"
          data-bs-keyboard="false"
          tabIndex={-1}
          aria-labelledby="sendingModalLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-body text-center">
                <p className="lead">Email is being sent...</p>
                <div className="spinner-border" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* <!-- Error Modal --> */}
        <div
          className="modal fade"
          id="errorModal"
          data-bs-backdrop="static"
          data-bs-keyboard="false"
          tabIndex={-1}
          aria-labelledby="errorModalLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content p-4">
              <div className="modal-body">
                <img
                  src="../assets/images/icons/warning.png"
                  width="100"
                  alt="Warning"
                />
                <hr />
                <p className="lead">
                  Error sending message. Please try again later.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* <!-- Successful Modal --> */}
        <div
          className="modal fade"
          id="successfulModal"
          data-bs-backdrop="static"
          data-bs-keyboard="false"
          tabIndex={-1}
          aria-labelledby="successfulModalLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content p-4">
              <div className="modal-body d-flex flex-column align-items-center justify-content-center">
                <img
                  src="../assets/images/icons/successful.png"
                  width="100"
                  alt="Success"
                />
                <hr />
                <p className="lead">
                  Your message has been sent successfully. We will get back to
                  you as soon as possible.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* Footer */}
      <Footer />
    </Fragment>
  );
}

export default Contact;
