import ContactSection from '../components/ContactSection';
import lake from '../images/2-image.png';
import g1 from '../images/gallery/Image-1.png';
import g10 from '../images/gallery/Image-10.png';
import g2 from '../images/gallery/Image-2.png';
import g3 from '../images/gallery/Image-3.png';
import g4 from '../images/gallery/Image-4.png';
import g5 from '../images/gallery/Image-5.png';
import g6 from '../images/gallery/Image-6.png';
import g8 from '../images/gallery/Image-8.png';
import g7 from '../images/gallery/Image7.png';
import g9 from '../images/turkeyhunt/Gobblers.png';
import heroImage from '../images/turkeyhunt/Turkey-Hero.png';
import TurkeyService from '../images/turkeyhunt/TurkeyService.png';
import styles from './TurkeyHunting.module.css';

export default function TurkeyHunting() {
  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero} style={{ backgroundImage: `url(${heroImage})`, backgroundPosition: 'top' }}>
        <div className={styles.overlay} />
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Turkey Hunting</h1>
          <p className={styles.heroSubtitle}>
            Our Turkey Hunting Service offers a thrilling and immersive experience for hunters of all skill levels. We provide high-quality turkey calls, shotguns, and expert guidance from our experienced guides
          </p>
        </div>
      </section>

      {/* Lake Gogebic Fishing Guide Section */}
      <section className={styles.splitSection}>
        <div className={styles.splitText}>
          <h2 className={styles.splitHeading}>
            Wisconsin Guided<br />Turkey Hunts
          </h2>
          <p className={styles.splitDescription}>
            Our experienced guides specialize in optimizing your turkey hunting adventure, from scouting ideal locations to providing decoys and expert calling techniques. Whether you're a seasoned hunter or new to turkey hunting, we ensure a rewarding hunt tailored to your skill level and preferences. Plan your next turkey hunting trip with us and discover available dates, package options, and accommodations near prime hunting grounds. Experience the thrill of guided turkey hunts in Wisconsin with expert guidance and unmatched outdoor hospitality.
          </p>
        </div>
        <div className={styles.splitImage} style={{ backgroundImage: `url(${lake})`, backgroundPositionX: 'center' }} />
      </section>

      {/* Catch Jumbo Perch Section */}
      <section className={styles.splitSection}>
        <div className={styles.splitImage} style={{ backgroundImage: `url(${g9})` }} />
        <div className={styles.splitText}>
          <h2 className={styles.splitHeading}>
            Gobblers and Toms
          </h2>
          <p className={styles.splitDescription}>
            Embark on an exhilarating guided turkey hunting experience amidst Wisconsin's picturesque landscapes. Our expert guides offer tailored hunts for gobblers and toms in prime locations across the state. Explore renowned hunting areas such as Chequamegon National Forest, Black River State Forest, and Horicon Marsh, known for their abundant turkey populations and diverse habitats.
            <br />
            Our experienced guides specialize in optimizing your turkey hunting adventure, from scouting ideal locations to providing decoys and expert calling techniques for gobblers and toms. Whether you're a seasoned hunter or new to turkey hunting, we ensure a rewarding hunt tailored to your skill level and preferences.</p>
        </div>
      </section>

      <section className={styles.whySection}>
        <div className={styles.container}>
          <div className={styles.whyContent}>
            <p className={styles.whyDescription}>
              Our Turkey Hunting Service offers a thrilling and immersive experience for hunters of all skill levels. We provide high-quality turkey calls, shotguns, and expert guidance from our experienced guides. They will lead you to prime hunting locations, use their expertise to call in birds, and provide personalized instruction on stalking and harvesting techniques. We also offer camouflage clothing and gear to help you blend in with the surroundings. 
            </p>
            <div style={{ backgroundImage: `url(${TurkeyService})`, backgroundPosition: 'top' }} />
          </div>
        </div>
      </section>

      <section className={styles.gallerySection}>
        <div className={styles.container}>
          <h2 className={styles.galleryCenterTitle}>
            <span className={styles.whiteText}>From Our</span>{' '}
            <span className={styles.accentText}>Gallery</span>
          </h2>
          <div className={styles.galleryGrid}>
            <div className={styles.galleryTile} style={{ backgroundImage: `url(${g1})` }} />
            <div className={styles.galleryTile} style={{ backgroundImage: `url(${g2})` }} />
            <div className={styles.galleryTile} style={{ backgroundImage: `url(${g3})` }} />
            <div className={styles.galleryTile} style={{ backgroundImage: `url(${g4})` }} />
            <div className={styles.galleryTile} style={{ backgroundImage: `url(${g5})` }} />
            <div className={styles.galleryTile} style={{ backgroundImage: `url(${g6})` }} />
            <div className={styles.galleryTile} style={{ backgroundImage: `url(${g7})` }} />
            <div className={styles.galleryTile} style={{ backgroundImage: `url(${g8})` }} />
            <div className={styles.galleryTile} style={{ backgroundImage: `url(${g9})` }} />
            <div className={styles.galleryTile} style={{ backgroundImage: `url(${g10})` }} />
          </div>
          <div className={styles.galleryButton}>
            <a href="/gallery" className={styles.viewGalleryBtn}>
              View Gallery
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <ContactSection />
    </>
  );
}