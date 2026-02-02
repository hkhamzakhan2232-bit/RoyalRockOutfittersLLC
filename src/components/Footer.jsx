import { Link } from 'react-router-dom';
import Logo from '../images/Logo.png';
import facebook from '../images/social/facebook.png';
import insta from '../images/social/insta.png';
import twitter from '../images/social/twitter.png';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <div className={styles.brand}>
            <img className={styles.brandLogo} src={Logo} alt="Royal Rock Outfitters" />
            <div className={styles.brandText}>Royal Rock Outfitters</div>
          </div>
          <div>
            Royal Rock Outfitters, we're passionate about sharing the thrill of the outdoors with others.
            As a team of experienced guides, hunters, and anglers, we've spent years exploring the wilderness
            and perfecting our craft. Our mission is to provide exceptional hunting and fishing experiences
            that create lifelong memories.
          </div>
        </div>
        <div>
          <div className={styles.colTitle}>Quick Links</div>
          <ul className={styles.links}>
            <li className={styles.linkItem}><Link className={styles.link} to="/">Home</Link></li>
            <li className={styles.linkItem}><Link className={styles.link} to="/about">About</Link></li>
            <li className={styles.linkItem}><Link className={styles.link} to="/icefishing">Ice Fishing</Link></li>
            <li className={styles.linkItem}><Link className={styles.link} to="/waterfowlhunt">Waterfowl Hunting</Link></li>
            <li className={styles.linkItem}><Link className={styles.link} to="/turkeyhunt">Turkey Hunting</Link></li>
          </ul>
        </div>
        <div>
          <div className={styles.colTitle}>More Links</div>
          <ul className={styles.links}>
            <li className={styles.linkItem}><Link className={styles.link} to="/">Term & Condition</Link></li>
            <li className={styles.linkItem}><Link className={styles.link} to="/">Privacy Policy</Link></li>
          </ul>
          <div className={styles.socials}>
            <div className={styles.socialBtn}>
              <img src={facebook} style={{ width: '100%' }}/>
            </div>
            <div className={styles.socialBtn}>
              <img src={twitter} style={{ width: '100%' }}/>
            </div>
            <div className={styles.socialBtn}>
              <img src={insta} style={{ width: '100%' }}/>
            </div>
          </div>
        </div>
        <div>
          <div className={styles.colTitle}>Contact Us</div>
          <div className={styles.contactList}>
            <div>
              <div className={styles.contactLabel}>Phone:</div>
              <div>+1 920-382-7053</div>
            </div>
            <div>
              <div className={styles.contactLabel}>Email:</div>
              <div>royalrockoutfitters@gmail.com</div>
            </div>
            <div>
              <div className={styles.contactLabel}>Address:</div>
              <div>Bergland, MI, United States, Michigan</div>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.divider} />
      <div className={styles.copyright}>Copyright 2024 Royal Rock Outfitters LLC, All Rights Reserved</div>
    </footer>
  );
}
