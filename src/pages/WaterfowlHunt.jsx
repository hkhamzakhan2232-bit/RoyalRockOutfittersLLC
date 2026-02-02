import ContactSection from '../components/ContactSection';
import heroImage from '../images/6-image.png';
import g1 from '../images/gallery/Image-1.png';
import g10 from '../images/gallery/Image-10.png';
import g2 from '../images/gallery/Image-2.png';
import g3 from '../images/gallery/Image-3.png';
import g4 from '../images/gallery/Image-4.png';
import g5 from '../images/gallery/Image-5.png';
import g6 from '../images/gallery/Image-6.png';
import g8 from '../images/gallery/Image-8.png';
import g7 from '../images/gallery/Image7.png';
import g9 from '../images/waterfowl/ducks.png';
import lake from '../images/waterfowl/truck.jpg';
import styles from './WaterfowlHunt.module.css';

export default function IceFishing() {
  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero} style={{ backgroundImage: `url(${heroImage})` }}>
        <div className={styles.overlay} />
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Waterfowl Hunting</h1>
          <p className={styles.heroSubtitle}>
            Our Waterfowl Hunting Service offers a comprehensive and exciting experience for hunters of all levels. We provide top-of-the-line shotguns, ammunition, and expert guidance from our experienced guides
          </p>
        </div>
      </section>

      {/* Lake Gogebic Fishing Guide Section */}
      <section className={styles.splitSection}>
        <div className={styles.splitText}>
          <h2 className={styles.splitHeading}>
            Guided Waterfowl<br/>Hunts In Wisconsin<br />And Michigan
          </h2>
          <p className={styles.splitDescription}>
            Waterfowl Hunting- $200 goose duck hunts
            -Waterfowl hunting in both Wisconsin and Michigan.
            -They offer guided waterfowl hunts
            <br />
            <br />
            Experience the excitement of guided waterfowl hunts amidst the scenic landscapes of Wisconsin and Michigan. Our expert guides offer tailored experiences for hunting ducks and geese in prime locations across both states. In Wisconsin, explore renowned areas like Chequamegon Bay, 
          </p>
        </div>
        <div className={styles.splitImage} style={{ backgroundImage: `url(${lake})` }} />
      </section>

      {/* Catch Jumbo Perch Section */}
      <section className={styles.splitSection}>
        <div className={styles.splitImage} style={{ backgroundImage: `url(${g9})` }} />
        <div className={styles.splitText}>
          <h2 className={styles.splitHeading}>
            Ducks n Geese:<br />Mallards n Honkers
          </h2>
          <p className={styles.splitDescription}>
            Experience the thrill of guided waterfowl hunts amidst the scenic landscapes of Wisconsin and Michigan. Our expert guides offer tailored experiences for hunting mallards and honkers in prime locations across both states. In Wisconsin, explore renowned areas like Chequamegon Bay, Horicon Marsh, and the Mississippi River flyway, known for diverse habitats and abundant waterfowl populations. Michigan boasts top hunting spots such as Saginaw Bay, Lake St. Clair, and the expansive wetlands of the Upper Peninsula, providing varied landscapes and thriving waterfowl populations year-roun
          </p>
        </div>
      </section>

      <section className={styles.whySection}>
        <div className={styles.container}>
          <div className={styles.whyContent}>
            <p className={styles.whyDescription}>
              Our Waterfowl Hunting Service offers a comprehensive and exciting experience for hunters of all levels. We provide top-of-the-line shotguns, ammunition, and expert guidance from our experienced guides. They will transport you to prime hunting locations, set up decoys, and use their expertise to call in birds. We also offer camouflage clothing and gear to help you blend in with the surroundings. To keep you energized throughout the hunt, we provide complimentary snacks and refreshments. All you need to bring is your hunting license, a passion for the sport, and a desire to bag your limit!
            </p>
            <div className={styles.WhyImage} style={{ backgroundImage: `url(${heroImage})`,}} />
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