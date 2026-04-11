import "bootstrap";
import styles from "./careerForm.module.scss";



function CareerForm() {
  return (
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
  );
}


export default CareerForm;