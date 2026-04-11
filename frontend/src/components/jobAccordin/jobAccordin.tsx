import "bootstrap";
import styles from "./jobAccordin.module.scss";
import { useState } from "react";
import { jobData } from "../../../frontend/data/jobData";

function JobAccordin() {
  // Track which accordion item is open, null means all closed
  const [openItem, setOpenItem] = useState<number | null>(null);

  // Toggle accordion item open/close
  const handleAccordionToggle = (id: number) => {
    // If clicking the same item that's open, close it
    // If clicking a different item, open it and close the previous
    setOpenItem(openItem === id ? null : id);
  };
  return (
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

        {/* React Controlled Accordion */}
        <div className="accordion">
          {jobData.map((job) => (
            <div className="accordion-item" key={job.id}>
              <h2 className="accordion-header">
                <button
                  className={`accordion-button ${openItem === job.id ? "" : "collapsed"}`}
                  id={styles.bold}
                  type="button"
                  onClick={() => handleAccordionToggle(job.id)}
                  aria-expanded={openItem === job.id}
                >
                  {job.title}
                </button>
              </h2>

              {/* Only render body if this item is open */}
              {openItem === job.id && (
                <div className="accordion-collapse">
                  <div className="accordion-body">
                    <span className={styles.bold}>Job Description:</span>{" "}
                    {job.description}
                    <br />
                    <br />
                    <span className={styles.bold}>Requirements:</span>{" "}
                    {job.requirements}
                    <br />
                    <br />
                    <span className={styles.bold}>Location:</span>{" "}
                    {job.location}
                    <br />
                    <span className={styles.bold}>Type:</span> {job.type}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default JobAccordin;
