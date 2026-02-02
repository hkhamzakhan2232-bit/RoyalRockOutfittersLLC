import ContactSection from '../components/ContactSection';
import heroImage from '../images/3-image.png';
import g1 from '../images/gallery/Image-1.png';
import g10 from '../images/gallery/Image-10.png';
import g2 from '../images/gallery/Image-2.png';
import g3 from '../images/gallery/Image-3.png';
import g4 from '../images/gallery/Image-4.png';
import g5 from '../images/gallery/Image-5.png';
import g6 from '../images/gallery/Image-6.png';
import g8 from '../images/gallery/Image-8.png';
import g9 from '../images/gallery/Image-9.png';
import g7 from '../images/gallery/Image7.png';
import lake from '../images/rect.png';
import styles from './IceFishing.module.css';

export default function IceFishing() {
  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero} style={{ backgroundImage: `url(${heroImage})` }}>
        <div className={styles.overlay} />
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Ice Fishing</h1>
          <p className={styles.heroSubtitle}>
            Experience the thrill of ice fishing on Wisconsin's premier frozen lakes. 
            Our expert guides will lead you to the best spots for catching trophy perch, 
            walleye, and more. Safe, exciting, and unforgettable winter adventures await.
          </p>
        </div>
      </section>

      {/* Lake Gogebic Fishing Guide Section */}
      <section className={styles.splitSection}>
        <div className={styles.splitText}>
          <h2 className={styles.splitHeading}>
            Lake Gogebic Fishing<br />Guide
          </h2>
          <p className={styles.splitSubtitle}>
            Ice Fishing- fishing trip $200
            Fishing for perch, and walleye in the Lake Gogebic area. (Located in Michigan's upper peninsula)
            <br />
            <br />
            <br />
            Key hotspots include the north end for walleye and panfish in shallow areas, mid-lake humps for walleye and pike in deeper waters, and the south end for larger walleye and pike around submerged structures and rocky points. Ensure you have a valid Michigan fishing license, adhere to local regulations regarding limits and size restrictions, and prioritize safety with appropriate gear and ice conditions during winter fishing.
          </p>
        </div>
        <div className={styles.splitImage} style={{ backgroundImage: `url(${lake})` }} />
      </section>

      {/* Catch Jumbo Perch Section */}
      <section className={styles.splitSection}>
        <div className={styles.splitImage} style={{ backgroundImage: `url(${g9})` }} />
        <div className={styles.splitText}>
          <h2 className={styles.splitHeading}>
            Catch Jumbo Perch<br />in Lake Gogebic
          </h2>
          <p className={styles.splitDescription}>
            Discover the thrill of catching jumbo perch in the pristine waters of Lake Gogebic, nestled in Michigan's captivating Upper Peninsula. Throughout the year, these prized fish can be found near vegetation and underwater structures, offering anglers ample opportunities for a rewarding fishing experience.
            <br />
            <br />
            Prime spots for jumbo perch include areas with submerged vegetation and along drop-offs, where they gather in search of food. Techniques such as using small jigs tipped with minnows or worms are effective in enticing these fish. Whether you prefer ice fishing during the winter months or casting from a boat during the warmer seasons, Lake Gogebic provides diverse settings for pursuing jumbo perch.
          </p>
        </div>
      </section>

      {/* Catching Walleye Section */}
      <section className={styles.splitSection}>
        <div className={styles.splitText}>
          <h2 className={styles.splitHeading}>
            Catching Walleye in<br />Lake Gogebic
          </h2>
          <p className={styles.splitDescription}>
            Embark on an exhilarating walleye fishing adventure in the expansive waters of Lake Gogebic, located in Michigan's breathtaking Upper Peninsula. Known for its thriving walleye population, Lake Gogebic offers year-round fishing opportunities, with peak seasons during spring and fall when walleye move to shallower waters and rocky points.
            <br />
            Effective techniques for catching walleye include jigging with minnows or leeches and trolling with crankbaits or spinner rigs. Key hotspots include shallow flats and rocky points in the north end, mid-lake humps, and deep holes in the south end. Whether you prefer fishing from a boat or ice fishing during winter, Lake Gogebic provides diverse settings to suit every angler's preference.
          </p>
        </div>
        <div className={styles.splitImage} style={{ backgroundImage: `url(${heroImage})` }} />
      </section>

      {/* Why Ice Fishing Section */}
      <section className={styles.whySection}>
        <div className={styles.container}>
          <div className={styles.whyContent}>
            <p className={styles.whyDescription}>
              Our Ice Fishing Service includes everything you need for a successful and enjoyable day on the ice. We provide top-quality ice fishing gear, including rods, reels, lures, and warm clothing to keep you comfortable in the cold. Our expert guides will transport you to the best fishing spots, drill holes, and provide personalized instruction and guidance to help you catch the big one. We also offer complimentary hot beverages and snacks to keep your energy up throughout the day. With our service, all you need to bring is your sense of adventure and a willingness to have a great time!
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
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