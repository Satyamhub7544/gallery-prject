import styles from "./Navigation.module.css";

function Navigation() {
  return (
    <div className={styles.title}>
      <div className="logo">
        <h2>Gallery</h2>
      </div>
      <div className={styles.tools}>
        <ul>
          <li>Home</li>
          <li>Album</li>
          <li>favorites</li>
          <li>Saved</li>
        </ul>
      </div>
    </div>
  );
}
export default Navigation;
