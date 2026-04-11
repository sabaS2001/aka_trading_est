import { useState } from "react";
import "bootstrap";
import styles from "./contactForm.module.scss";

// Form data interface
interface FormData {
  fullName: string;
  email: string;
  phoneNumber: string;
  companyName: string;
  inquiry: string;
}

// Form errors interface
interface FormErrors {
  fullName?: string;
  email?: string;
  phoneNumber?: string;
  companyName?: string;
  inquiry?: string;
}

function ContactForm() {
  // Form data state
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    phoneNumber: "",
    companyName: "",
    inquiry: "",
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
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error for this field when user starts typing
    if (submitted) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Validate form
  const validateForm = (): FormErrors => {
    const errors: FormErrors = {};

    // Full Name
    if (!formData.fullName.trim()) {
      errors.fullName = "Full Name is required.";
    } else if (formData.fullName.trim().length < 2) {
      errors.fullName = "Full Name must be at least 2 characters.";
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

    // Company Name
    if (!formData.companyName.trim()) {
      errors.companyName = "Company Name is required.";
    }

    // Inquiry
    if (!formData.inquiry.trim()) {
      errors.inquiry = "Inquiry is required.";
    } else if (formData.inquiry.trim().length < 10) {
      errors.inquiry = "Inquiry must be at least 10 characters.";
    }

    return errors;
  };

  // Get input class based on validation state
  const getInputClass = (field: keyof FormErrors, extra?: string) => {
    const base = extra ? `form-control mt-2 ${extra}` : "form-control mt-2";
    if (!submitted) return base;
    return `${base} ${formErrors[field] ? "is-invalid" : "is-valid"}`;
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

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/contact`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fullName: formData.fullName,
            email: formData.email,
            phoneNumber: formData.phoneNumber,
            companyName: formData.companyName,
            inquiry: formData.inquiry,
          }),
        }
      );

      if (!response.ok) throw new Error("Failed to send");

      setIsSuccess(true);
      setIsSubmitting(false);

      // Reset form
      setFormData({
        fullName: "",
        email: "",
        phoneNumber: "",
        companyName: "",
        inquiry: "",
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
    <div className="col-12 col-lg-6 mb-4 scroll-section slide-in-left">
      <div className={`${styles.form} px-2`} id={styles.message_form}>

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
            <span>Sending your message...</span>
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
              Your message has been sent successfully! We will get back to
              you as soon as possible.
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
            <span>Error sending your message. Please try again later.</span>
          </div>
        )}

        <form noValidate onSubmit={handleSubmit}>
          <h2>Let's Get In Touch</h2>

          {/* Full Name */}
          <div className="mb-4">
            <label htmlFor="fullName" className="fs-5">
              Full Name:
            </label>
            <input
              type="text"
              className={getInputClass("fullName")}
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              required
            />
            {submitted && formErrors.fullName && (
              <div className="invalid-feedback text-start px-3">
                <h6>{formErrors.fullName}</h6>
              </div>
            )}
          </div>

          {/* Email */}
          <div className="mb-4">
            <label htmlFor="email" className="fs-5">
              Email Address:
            </label>
            <input
              type="email"
              className={getInputClass("email")}
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
            {submitted && formErrors.email && (
              <div className="invalid-feedback text-start px-3">
                <h6>{formErrors.email}</h6>
              </div>
            )}
          </div>

          {/* Phone Number */}
          <div className="mb-4">
            <label htmlFor="phoneNumber" className="fs-5">
              Phone Number:
            </label>
            <input
              type="tel"
              className={getInputClass("phoneNumber")}
              id="phoneNumber"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleInputChange}
              required
            />
            {submitted && formErrors.phoneNumber && (
              <div className="invalid-feedback text-start px-3">
                <h6>{formErrors.phoneNumber}</h6>
              </div>
            )}
          </div>

          {/* Company Name */}
          <div className="mb-4">
            <label htmlFor="companyName" className="fs-5">
              Company Name:
            </label>
            <input
              type="text"
              className={getInputClass("companyName")}
              id="companyName"
              name="companyName"
              value={formData.companyName}
              onChange={handleInputChange}
              required
            />
            {submitted && formErrors.companyName && (
              <div className="invalid-feedback text-start px-3">
                <h6>{formErrors.companyName}</h6>
              </div>
            )}
          </div>

          {/* Inquiry */}
          <div className="mb-4">
            <label htmlFor="inquiry" className="fs-5">
              Inquiry:
            </label>
            <textarea
              className={getInputClass("inquiry", "py-2")}
              id="inquiry"
              name="inquiry"
              value={formData.inquiry}
              onChange={handleInputChange}
              rows={6}
              required
            ></textarea>
            {submitted && formErrors.inquiry && (
              <div className="invalid-feedback text-start px-3">
                <h6>{formErrors.inquiry}</h6>
              </div>
            )}
          </div>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Submit Message"}
          </button>

        </form>
      </div>
    </div>
  );
}

export default ContactForm;