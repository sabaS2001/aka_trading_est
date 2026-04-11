import "bootstrap";
import styles from "./modal.module.scss";

function Error() {
  return (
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
            <p className="lead">
              Error sending message. Please try again later.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Error;
