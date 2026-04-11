import { useState } from "react";
import "bootstrap";
import styles from "./careerForm.module.scss";

// Form data interface
interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  position: string;
  cv: File | null;
}

// Form errors interface
interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phoneNumber?: string;
  position?: string;
  cv?: string;
}

function CareerForm() {
  // Form data state
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    position: "",
    cv: null,
  });

  // Form errors state
  const [formErrors, setFormErrors] = useState<FormErrors>({});

  // Track if form has been submitted to show errors
  const [submitted, setSubmitted] = useState(false);

  // Track form submission status
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);

  // Handle input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error for this field when user starts typing
    if (submitted) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Handle file change
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData((prev) => ({ ...prev, cv: file }));

    // Clear cv error when user uploads a file
    if (submitted) {
      setFormErrors((prev) => ({ ...prev, cv: "" }));
    }
  };

  // Validate form
  const validateForm = (): FormErrors => {
    const errors: FormErrors = {};

    // First Name
    if (!formData.firstName.trim()) {
      errors.firstName = "First Name is required.";
    } else if (formData.firstName.trim().length < 2) {
      errors.firstName = "First Name must be at least 2 characters.";
    }

    // Last Name
    if (!formData.lastName.trim()) {
      errors.lastName = "Last Name is required.";
    } else if (formData.lastName.trim().length < 2) {
      errors.lastName = "Last Name must be at least 2 characters.";
    }

    // Email
    if (!formData.email.trim()) {
      errors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Please enter a valid email address.";
    }

    // Phone Number
    if (!formData.phoneNumber.trim()) {
      errors.phoneNumber = "Phone Number is required.";
    } else if (!/^\+?[\d\s\-()]{7,15}$/.test(formData.phoneNumber)) {
      errors.phoneNumber = "Please enter a valid phone number.";
    }

    // Position
    if (!formData.position.trim()) {
      errors.position = "Position is required.";
    }

    // CV
    if (!formData.cv) {
      errors.cv = "Please upload your CV.";
    } else {
      const allowedTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ];
      if (!allowedTypes.includes(formData.cv.type)) {
        errors.cv = "Only PDF, DOC, or DOCX files are allowed.";
      }
    }

    return errors;
  };

  // Get input class based on validation state
  const getInputClass = (field: keyof FormErrors) => {
    if (!submitted) return "form-control";
    return `form-control ${formErrors[field] ? "is-invalid" : "is-valid"}`;
  };

  // Handle form submit
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setIsSuccess(false);
    setIsError(false);

    const errors = validateForm();
    setFormErrors(errors);

    // If there are errors stop here
    if (Object.keys(errors).length > 0) return;

    try {
      setIsSubmitting(true);

      const data = new FormData();
      data.append("firstName", formData.firstName);
      data.append("lastName", formData.lastName);
      data.append("email", formData.email);
      data.append("phoneNumber", formData.phoneNumber);
      data.append("position", formData.position);
      if (formData.cv) {
        data.append("cv", formData.cv);
      }

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/career`,
        {
          method: "POST",
          body: data,
        }
      );

      if (!response.ok) throw new Error("Failed to send");

      setIsSuccess(true);
      setIsSubmitting(false);

      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        position: "",
        cv: null,
      });
      setSubmitted(false);
      setFormErrors({});

    } catch (error) {
      console.error("Error:", error);
      setIsError(true);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="col-12 col-lg-6 scroll-section slide-in-right">
      <div className={`mx-5 px-4 py-5 ${styles.careerBox}`}>
        <h2 className="text-start py-2 mb-4">Fill Out The Form:</h2>

        {/* Submitting State */}
        {isSubmitting && (
          <div
            className="alert d-flex align-items-center gap-3"
            style={{
              backgroundColor: "#e8f0fe",
              color: "#153A69",
              border: "1px solid #153A69",
            }}
          >
            <div className="spinner-border spinner-border-sm" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <span>Sending your application...</span>
          </div>
        )}

        {/* Success State */}
        {isSuccess && (
          <div
            className="alert d-flex align-items-center gap-3"
            style={{
              backgroundColor: "#e6f4ea",
              color: "#153A69",
              border: "1px solid #153A69",
            }}
          >
            <img
              src="../assets/images/icons/successful.png"
              width="30"
              alt="Success"
            />
            <span>
              Your application has been sent successfully! We will get back
              to you as soon as possible.
            </span>
          </div>
        )}

        {/* Error State */}
        {isError && (
          <div
            className="alert d-flex align-items-center gap-3"
            style={{
              backgroundColor: "#fce8e8",
              color: "#153A69",
              border: "1px solid #153A69",
            }}
          >
            <img
              src="../assets/images/icons/warning.png"
              width="30"
              alt="Error"
            />
            <span>
              Error sending your application. Please try again later.
            </span>
          </div>
        )}

        <form noValidate onSubmit={handleSubmit}>

          {/* First Name */}
          <div className="d-flex flex-column mt-3">
            <label className="mb-2" htmlFor="firstName">
              First Name: <span>*</span>
            </label>
            <input
              className={getInputClass("firstName")}
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              autoComplete="given-name"
              required
            />
            {submitted && formErrors.firstName && (
              <div className="invalid-feedback text-start px-3">
                <h6>{formErrors.firstName}</h6>
              </div>
            )}
          </div>

          {/* Last Name */}
          <div className="d-flex flex-column mt-3">
            <label className="mb-2" htmlFor="lastName">
              Last Name: <span>*</span>
            </label>
            <input
              className={getInputClass("lastName")}
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleInputChange}
              autoComplete="family-name"
              required
            />
            {submitted && formErrors.lastName && (
              <div className="invalid-feedback text-start px-3">
                <h6>{formErrors.lastName}</h6>
              </div>
            )}
          </div>

          {/* Email */}
          <div className="d-flex flex-column mt-3">
            <label className="mb-2" htmlFor="email">
              Email: <span>*</span>
            </label>
            <input
              className={getInputClass("email")}
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              autoComplete="email"
              required
            />
            {submitted && formErrors.email && (
              <div className="invalid-feedback text-start px-3">
                <h6>{formErrors.email}</h6>
              </div>
            )}
          </div>

          {/* Phone Number */}
          <div className="d-flex flex-column mt-3">
            <label className="mb-2" htmlFor="phoneNumber">
              Phone Number: <span>*</span>
            </label>
            <input
              className={getInputClass("phoneNumber")}
              type="tel"
              id="phoneNumber"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleInputChange}
              autoComplete="tel"
              required
            />
            {submitted && formErrors.phoneNumber && (
              <div className="invalid-feedback text-start px-3">
                <h6>{formErrors.phoneNumber}</h6>
              </div>
            )}
          </div>

          {/* Position */}
          <div className="d-flex flex-column mt-3">
            <label className="mb-2" htmlFor="position">
              Position: <span>*</span>
            </label>
            <input
              className={getInputClass("position")}
              type="text"
              id="position"
              name="position"
              value={formData.position}
              onChange={handleInputChange}
              autoComplete="organization-title"
              required
            />
            {submitted && formErrors.position && (
              <div className="invalid-feedback text-start px-3">
                <h6>{formErrors.position}</h6>
              </div>
            )}
          </div>

          {/* Upload CV */}
          <div className={`d-flex flex-column mt-3 ${styles.fileInput}`}>
            <label className="mb-2" htmlFor="cv">
              Upload CV: <span>*</span>
            </label>
            <input
              type="file"
              className={getInputClass("cv")}
              id="cv"
              name="cv"
              aria-label="Upload"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              required
            />
            {submitted && formErrors.cv && (
              <div className="invalid-feedback text-start px-3">
                <h6>{formErrors.cv}</h6>
              </div>
            )}
          </div>

          {/* Submit Button */}
          <div className="d-flex flex-column mt-5">
            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Submit"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default CareerForm;