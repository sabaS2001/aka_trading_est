import { Fragment, useEffect } from "react";
import NavBarDark from "../../components/navbarDark/navbarDark";
import Footer from "../../components/footer/footer";
import "bootstrap";
import styles from "./careers.module.scss";

function Career() {
  useEffect(() => {
    document.title = "Careers";
  }, []);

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
            <div className="col-12 col-lg-6 d-flex align-items-center justify-content-center scroll-section slide-in-left">
              <div className={`w-100 mx-2 px-5 ${styles.jobVacancies}`}>
                <h1 className="text-center mb-5" style={{ color: "#153A69" }}>
                  Join Our Team
                </h1>
                <p className="text-center mb-5 lead">
                  Discover exciting opportunities at AKA Trading Est. We are seeking
                  dedicated professionals to contribute to our commitment to delivering
                  high-quality solutions in the industry. Explore our current openings
                  below and submit your application!
                </p>

                {/* Bootstrap Accordion for Job Listings */}
                <div className="accordion" id="jobAccordion">

                  {/* Job 1: Sales Manager */}
                  <div className="accordion-item">
                    <h2 className="accordion-header lead" id="headingOne">
                      <button
                        className="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapseOne"
                        aria-expanded="false"
                        aria-controls="collapseOne"
                      >
                        Sales Manager - Construction Materials
                      </button>
                    </h2>
                    <div
                      id="collapseOne"
                      className="accordion-collapse collapse"
                      aria-labelledby="headingOne"
                      data-bs-parent="#jobAccordion"
                    >
                      <div className="accordion-body">
                        <strong>Job Description:</strong> Lead our sales team in promoting
                        high-quality cladding, silicone, and wood products to clients in the
                        construction industry. Develop strategies to expand market reach and
                        build strong client relationships.
                        <br /><br />
                        <strong>Requirements:</strong> Bachelor's degree in Business or related
                        field, 3+ years in sales, excellent communication skills, and knowledge
                        of construction materials.
                        <br /><br />
                        <strong>Location:</strong> Amman, Jordan<br />
                        <strong>Type:</strong> Full-time
                      </div>
                    </div>
                  </div>

                  {/* Job 2: Project Coordinator */}
                  <div className="accordion-item">
                    <h2 className="accordion-header" id="headingTwo">
                      <button
                        className="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapseTwo"
                        aria-expanded="false"
                        aria-controls="collapseTwo"
                      >
                        Project Coordinator - Wood Products Division
                      </button>
                    </h2>
                    <div
                      id="collapseTwo"
                      className="accordion-collapse collapse"
                      aria-labelledby="headingTwo"
                      data-bs-parent="#jobAccordion"
                    >
                      <div className="accordion-body">
                        <strong>Job Description:</strong> Coordinate projects involving wood
                        product sourcing, quality control, and delivery. Work closely with
                        suppliers and clients to ensure timely and efficient operations.
                        <br /><br />
                        <strong>Requirements:</strong> Diploma or degree in Logistics/Supply
                        Chain, 2+ years in project coordination, proficiency in MS Office, and
                        familiarity with wood industry standards.
                        <br /><br />
                        <strong>Location:</strong> Amman, Jordan<br />
                        <strong>Type:</strong> Full-time
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            {/* Second Column: Careers Form */}
            <div className="col-12 col-lg-6 scroll-section slide-in-right">
              <div className={`mx-5 px-4 py-5 ${styles.careerBox}`}>
                <h2 className="text-start py-2 mb-4">Fill Out The Form:</h2>
                <form className="needs-validation" noValidate>

                  {/* First Name */}
                  <div className="d-flex flex-column mt-3">
                    <label className="mb-2" htmlFor="firstName">
                      First Name: <span>*</span>
                    </label>
                    <input
                      className="form-control"
                      type="text"
                      id="firstName"
                      name="firstName"
                      autoComplete="given-name"
                      required
                    />
                    <div className="invalid-feedback text-start px-3">
                      <h5>Invalid First Name.</h5>
                    </div>
                  </div>

                  {/* Last Name */}
                  <div className="d-flex flex-column mt-3">
                    <label className="mb-2" htmlFor="lastName">
                      Last Name: <span>*</span>
                    </label>
                    <input
                      className="form-control"
                      type="text"
                      id="lastName"
                      name="lastName"
                      autoComplete="family-name"
                      required
                    />
                    <div className="invalid-feedback text-start px-3">
                      <h5>Invalid Last Name.</h5>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="d-flex flex-column mt-3">
                    <label className="mb-2" htmlFor="email">
                      Email: <span>*</span>
                    </label>
                    <input
                      className="form-control"
                      type="email"
                      id="email"
                      name="email"
                      autoComplete="email"
                      required
                    />
                    <div className="invalid-feedback text-start px-3">
                      <h5>Invalid Email.</h5>
                    </div>
                  </div>

                  {/* Phone Number */}
                  <div className="d-flex flex-column mt-3">
                    <label className="mb-2" htmlFor="phoneNumber">
                      Phone Number: <span>*</span>
                    </label>
                    <input
                      className="form-control"
                      type="tel"
                      id="phoneNumber"
                      name="phoneNumber"
                      autoComplete="tel"
                      required
                    />
                    <div className="invalid-feedback text-start px-3">
                      <h5>Invalid Phone Number.</h5>
                    </div>
                  </div>

                  {/* Position */}
                  <div className="d-flex flex-column mt-3">
                    <label className="mb-2" htmlFor="position">
                      Position: <span>*</span>
                    </label>
                    <input
                      className="form-control"
                      type="text"
                      id="position"
                      name="position"
                      autoComplete="organization-title"
                      required
                    />
                    <div className="invalid-feedback text-start px-3">
                      <h5>Invalid Position.</h5>
                    </div>
                  </div>

                  {/* Upload CV */}
                  <div className={`d-flex flex-column mt-3 ${styles.fileInput}`}>
                    <label className="mb-2" htmlFor="cv">
                      Upload CV: <span>*</span>
                    </label>
                    <input
                      type="file"
                      className="form-control"
                      id="cv"
                      name="cv"
                      aria-label="Upload"
                      accept=".pdf,.doc,.docx"
                      required
                    />
                    <div className="invalid-feedback text-start px-3">
                      <h5>Please upload a valid CV file.</h5>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="d-flex flex-column mt-5">
                    <button type="submit">Submit</button>
                  </div>

                </form>
              </div>
            </div>

          </div>
        </section>

        {/* Sending Modal */}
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

        {/* Error Modal */}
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
                  alt="Warning Icon"
                />
                <hr />
                <p className="lead">Error sending message. Please try again later.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Successful Modal */}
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
                  alt="Success Icon"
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
      <Footer />
    </Fragment>
  );
}

export default Career;