import ContactSection from '../components/ContactSection';
import heroImage from '../images/Rectangle-4.png';
import image1 from '../images/gallery/Image-1.png';
import image10 from '../images/gallery/Image-10.png';
import image11 from '../images/gallery/Image-11.png';
import image12 from '../images/gallery/Image-12.png';
import image13 from '../images/gallery/Image-13.png';
import image14 from '../images/gallery/Image-14.png';
import image15 from '../images/gallery/Image-15.png';
import image16 from '../images/gallery/Image-16.png';
import image17 from '../images/gallery/Image-17.png';
import image18 from '../images/gallery/Image-18.png';
import image19 from '../images/gallery/Image-19.png';
import image2 from '../images/gallery/Image-2.png';
import image20 from '../images/gallery/Image-20.png';
import image3 from '../images/gallery/Image-3.png';
import image4 from '../images/gallery/Image-4.png';
import image5 from '../images/gallery/Image-5.png';
import image6 from '../images/gallery/Image-6.png';
import image8 from '../images/gallery/Image-8.png';
import image9 from '../images/gallery/Image-9.png';
import image7 from '../images/gallery/Image7.png';
import styles from './Gallery.module.css';

const images = [
  image1,image2,image3,image4,image5,image6,image7,image8,image9,image10,
  image11,image12,image13,image14,image15,image16,image17,image18,image19,image20
];

export default function Gallery() {
  return (
    <>
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        {/* Hero Section */}
        <section
          style={{
            position: 'relative',
            minHeight: '60vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            color: '#fff',
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.6) 100%)',
              zIndex: 0,
            }}
          />
          <div style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', padding: '2rem' }}>
            <h1 style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', fontWeight: 700 }}>Gallery</h1>
            <p style={{ marginTop: '1rem', fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', lineHeight: 1.6 }}>
              Explore the beauty and excitement of our hunting and fishing adventures through our gallery.
              From the rush of landing a trophy catch to the thrill of bagging a prized bird, our photos capture
              the essence of the outdoor experience. Browse our collection to relive the memories and get inspired
              for your next adventure!
            </p>
          </div>
        </section>

        <section className={styles.masonry}>
          <div className={styles.group}>
            
            {/* Row 1: Rectangle + Square */}
            <div className={styles.row}>
              <div 
                className={styles.tile} 
                style={{ 
                  backgroundImage: `url(${image1})`, 
                  flex: 1.5,
                  height: '60vh'
                }} 
              />
              <div 
                className={styles.tile} 
                style={{ 
                  backgroundImage: `url(${image2})`, 
                  flex: 1,
                  height: '60vh'
                }} 
              />
            </div>

            {/* Row 2: Wide Rectangle */}
            <div className={styles.rowFull}>
              <div 
                className={styles.tile} 
                style={{ 
                  backgroundImage: `url(${image3})`, 
                  width: '100%',
                  height: '60vh'
                }} 
              />
            </div>

            {/* Row 3: Square + Rectangle */}
            <div className={styles.row}>
              <div 
                className={styles.tile} 
                style={{ 
                  backgroundImage: `url(${image4})`, 
                  flex: 1,
                  height: '60vh'
                }} 
              />
              <div 
                className={styles.tile} 
                style={{ 
                  backgroundImage: `url(${image5})`, 
                  flex: 1.5,
                  height: '60vh'
                }} 
              />
            </div>

            {/* Row 4: Rectangle + Square */}
            <div className={styles.row}>
              <div 
                className={styles.tile} 
                style={{ 
                  backgroundImage: `url(${image6})`, 
                  flex: 1.5,
                  height: '60vh'
                }} 
              />
              <div 
                className={styles.tile} 
                style={{ 
                  backgroundImage: `url(${image7})`, 
                  flex: 1,
                  height: '60vh'
                }} 
              />
            </div>

            {/* Row 5: Wide Rectangle */}
            <div className={styles.rowFull}>
              <div 
                className={styles.tile} 
                style={{ 
                  backgroundImage: `url(${image8})`, 
                  width: '100%',
                  height: '60vh'
                }} 
              />
            </div>

            {/* Row 6: Square + Rectangle */}
            <div className={styles.row}>
              <div 
                className={styles.tile} 
                style={{ 
                  backgroundImage: `url(${image9})`, 
                  flex: 1,
                  height: '60vh'
                }} 
              />
              <div 
                className={styles.tile} 
                style={{ 
                  backgroundImage: `url(${image10})`, 
                  flex: 1.5,
                  height: '60vh'
                }} 
              />
            </div>

            {/* Row 7: Rectangle + Square */}
            <div className={styles.row}>
              <div 
                className={styles.tile} 
                style={{ 
                  backgroundImage: `url(${image11})`, 
                  flex: 1.5,
                  height: '60vh'
                }} 
              />
              <div 
                className={styles.tile} 
                style={{ 
                  backgroundImage: `url(${image12})`, 
                  flex: 1,
                  height: '60vh'
                }} 
              />
            </div>

            {/* Row 8: Wide Rectangle */}
            <div className={styles.rowFull}>
              <div 
                className={styles.tile} 
                style={{ 
                  backgroundImage: `url(${image13})`, 
                  width: '100%',
                  height: '60vh'
                }} 
              />
            </div>

            {/* Row 9: Square + Rectangle */}
            <div className={styles.row}>
              <div 
                className={styles.tile} 
                style={{ 
                  backgroundImage: `url(${image14})`, 
                  flex: 1,
                  height: '60vh'
                }} 
              />
              <div 
                className={styles.tile} 
                style={{ 
                  backgroundImage: `url(${image15})`, 
                  flex: 1.5,
                  height: '60vh'
                }} 
              />
            </div>

            {/* Row 10: Rectangle + Square */}
            <div className={styles.row}>
              <div 
                className={styles.tile} 
                style={{ 
                  backgroundImage: `url(${image16})`, 
                  flex: 1.5,
                  height: '60vh'
                }} 
              />
              <div 
                className={styles.tile} 
                style={{ 
                  backgroundImage: `url(${image17})`, 
                  flex: 1,
                  height: '60vh'
                }} 
              />
            </div>

          </div>
        </section>
      </div>

      <ContactSection />
    </>
  );
}