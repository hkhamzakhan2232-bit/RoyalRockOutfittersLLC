import ContactSection from '../components/ContactSection';
import huntingImage from '../images/1-image.png';
import heroImage from '../images/8-image.png';
import fishIcon from '../images/fish-icon.png';
import guidesImage from '../images/imSoExhausted.png';
import styles from './WhyChooseUs.module.css';

export default function WhyChooseUs() {
  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero} style={{ backgroundImage: `url(${heroImage})` }}>
        <div className={styles.overlay} />
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Why Choose Us</h1>
          <p className={styles.heroDescription}>Meet our expert guides, seasoned outdoor enthusiasts with a deep understanding of the wilderness. Personalized Expeditions. We craft unique experiences tailored to your skills and interests. </p>
        </div>
      </section>

      {/* Experienced Guides Section */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.twoColumn}>
            <div className={styles.textContent}>
              <h2 className={styles.sectionHeading}>
                <span className={styles.accentText}>Experienced</span>{' '}
                <span className={styles.whiteText}>Guides</span>
              </h2>
              <p className={styles.description}>
                 Our guides are seasoned hunters and anglers with a wealth of knowledge. Customized Adventures: We tailor our trips to your skill level and preferences. Family-Oriented: Activities are designed to be enjoyable and safe for families and kids.
                 Inclusive: We actively support and welcome women and veterans.
                  <br />
                 We craft unique experiences tailored to your skills and interests. Family-Friendly: Our activities prioritize safety and fun for all ages. Inclusive Outdoors: We embrace and encourage participation from women and veterans, fostering a welcoming environment for everyone to enjoy the great outdoors..
              </p>
            </div>
            <div className={styles.imageContent}>
              <div 
                className={styles.featureImage}
                style={{ backgroundImage: `url(${guidesImage})`, height: '610px' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Hunting Adventure Section */}
      <section className={styles.section} style={{ background: '#000' }}>
        <div className={styles.container}>
          <div className={styles.twoColumnReverse}>
            <div className={styles.imageContent}>
              <div 
                className={styles.featureImage}
                style={{ backgroundImage: `url(${huntingImage})`, height: '600px' }}
              />
            </div>
            <div className={styles.textContent}>
              <h2 className={styles.sectionHeading}>
                <span className={styles.whiteText}>Hunting</span>{' '}
                <span className={styles.accentText}>Adventure</span>
              </h2>
              <p className={styles.description}>
                Experience the ultimate ice fishing, waterfowl hunting, and turkey hunting in the beautiful landscapes of Wisconsin and Michigan. In Wisconsin, prime locations include Chequamegon-Nicolet National Forest, Black River State Forest, and Horicon Marsh, where diverse wildlife and stunning scenery await. In Michigan, explore the rich hunting grounds of Huron-Manistee National Forest, Sleeping Bear Dunes, and the Upper Peninsula, offering abundant opportunities for a successful hunt.
Ensure you have the proper licenses, follow bag limits, and observe all safety regulations, including wearing blaze orange during firearm seasons. 
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Info Cards Grid Section */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.infoGrid}>
            <div className={styles.infoCard}>
              <h3 className={styles.infoTitle}>
                <span className={styles.accentText}>Hunting</span>{' '}
                <span className={styles.whiteText}>Adventures</span>
              </h3>
              <p className={styles.infoDescription}>
                Our hunting adventures are tailored to provide the best possible experience. 
                We focus on quality over quantity, ensuring each trip is memorable and successful. 
                From waterfowl to turkey, we guide you through Wisconsin and Michigan's finest 
                hunting grounds with expert knowledge and proven strategies.
              </p>
            </div>

            <div className={styles.infoCard}>
              <h3 className={styles.infoTitle}>
                <span className={styles.accentText}>Fishing</span>{' '}
                <span className={styles.whiteText}>Excursions</span>
              </h3>
              <p className={styles.infoDescription}>
                Join us for ice fishing and open-water trips designed to target trophy fish. 
                Our guides know the best spots, the right techniques, and how to adapt to 
                changing conditions. Whether you're a seasoned angler or trying it for the 
                first time, we'll help you reel in the big one.
              </p>
            </div>

            <div className={styles.infoCard}>
              <h3 className={styles.infoTitle}>
                <span className={styles.accentText}>Family-Friendly</span>{' '}
                <span className={styles.whiteText}>Environment</span>
              </h3>
              <p className={styles.infoDescription}>
                We believe the outdoors should be accessible to everyone. Our trips are designed 
                to be safe and welcoming for families, kids, and beginners. We take pride in 
                teaching the next generation about conservation, respect for nature, and the 
                joy of outdoor recreation.
              </p>
            </div>

            <div className={styles.infoCard}>
              <h3 className={styles.infoTitle}>
                <span className={styles.accentText}>History of</span>{' '}
                <span className={styles.whiteText}>Satisfaction</span>
              </h3>
              <p className={styles.infoDescription}>
                With years of guiding experience and countless satisfied clients, we've built 
                a reputation for excellence. Our commitment to quality, safety, and ethical 
                hunting and fishing practices has earned us the trust of outdoor enthusiasts 
                across the region. We support veterans and proudly carry on outdoor traditions.
              </p>
            </div>
          </div>
        </div>
        
        {/* Fish decoration at bottom */}
        <div className={styles.sectionFish}>
          <img src={fishIcon} alt="" className={styles.sectionFishImage} />
        </div>
      </section>

      {/* Contact Section */}
      <ContactSection />
    </>
  );
}