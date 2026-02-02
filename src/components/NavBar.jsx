import { Link } from 'react-router-dom';
import Logo from '../images/Logo.png';
import styles from './NavBar.module.css';

export default function NavBar() {
  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <img className={styles.brand} src={Logo} alt="Royal Rock Outfitters" />
        <ul className={styles.menu}>
          <li>
            <Link className={styles.link} to="/">Home</Link>
          </li>
          <li>
            <Link className={styles.link} to="/about">About Us</Link>
          </li>
          <li>
            <Link className={styles.link} to="/whychooseus">Why Choose Us</Link>
          </li>
          <li>
            <Link className={styles.link} to="/icefishing">Ice Fishing</Link>
          </li>
          <li>
            <Link className={styles.link} to="/waterfowlhunt">Waterfowl Hunting</Link>
          </li>
          <li>
            <Link className={styles.link} to='/turkeyhunt'>Turkey Hunting</Link>
          </li>
          <li>
            <Link className={styles.link} to="/gallery">Gallery</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
