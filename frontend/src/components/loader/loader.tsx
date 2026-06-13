import styles from "./loader.module.scss";

function Loader() {
  return (
    <div className={styles.loader_wrapper}>
      <div className={styles.spinner} />
    </div>
  );
}

export default Loader;