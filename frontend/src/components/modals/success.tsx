import "bootstrap";
import styles from "./modal.module.scss";

function Success() {
  return (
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
              Your message has been sent successfully. We will get back to you
              as soon as possible.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Success;
