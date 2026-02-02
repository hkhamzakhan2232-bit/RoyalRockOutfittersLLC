import { Link } from 'react-router-dom';
import ContactSection from '../components/ContactSection';
import image1 from '../images/1-image.png';
import image2 from '../images/2-image.png';
import image3 from '../images/3-image.png';
import image4 from '../images/4-image.png';
import image5 from '../images/5-image.png';
import image6 from '../images/6-image.png';
import image7 from '../images/7-image.png';
import image8 from '../images/8-image.png';
import JhonD from '../images/albert-dera-ILip77SbmOE-unsplash.png';
import fishIcon from '../images/fish-icon.png';
import heroImage from '../images/Home-Hero.png';
import MikeH from '../images/Mike-H.png';
import AdventureBackground from '../images/Rectangle 9.png';
import Rectangle12 from '../images/Rectangle12.png';
import SarahL from '../images/Sarah-L.png';
import Lol from '../images/Screenshot 2026-01-31 132717.png';
import whoImg from '../images/WhoWeAre.png';

import styles from './Home.module.css';

export default function Home() {
  const heroStyle = {
    backgroundImage: `linear-gradient(0deg, rgba(0,0,0,0), rgba(0,0,0,0)), url(${heroImage})`,
  };

  return (
    <div className={styles.page}>
      <div className={styles.glowOne} />
      <div className={styles.glowTwo} />
      <section className={styles.hero} style={heroStyle}>
        <div className={styles.overlay} />
        <div className={styles.content}>
          <h1 className={styles.title}>
            Experience the Ultimate <span className={styles.accent}>Hunting</span> and <span className={styles.accent}>Fishing</span> Adventures in Wisconsin & Michigan
          </h1>
          <p className={styles.subtitle}>
            Guided Ice Fishing, Waterfowl, and Turkey Hunting Expeditions. Welcome to the heart of Wisconsin and Michigan's hunting and fishing world. From ice fishing for jumbo perch and walleye on Lake Gogebic to chasing waterfowl and turkey in our wild landscapes, we bring you right into the action. Gear up and get ready for a journey into the great outdoors.
          </p>
          <div className={styles.actions}>
            <button className={styles.primaryBtn}>Book Hunt Now</button>
          </div>
          <div className={styles.heroFish}>
            <img src={fishIcon} alt="" className={styles.heroFishImage} />
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.sectionGlow} ${styles.glowA}`} />
        <div className={styles.contentLayer}>
          <div className={styles.who}>
            <div className={styles.whoText}>
              <div className={styles.badge}>|| About Us</div>
              <h2>Who We Are</h2>
              <p>
                Boyd Sutfin. Boyd has over 16 years of experience guiding and a lifetime of experience hunting and fishing. Boyd's passion for the outdoors is truly what grew this business and made it successful. Boyd has a drive like no other to provide the best possible outcome for his clients. Boyd is the main contact for the business.
              </p>
              <div className={styles.cta}>
                <Link className={styles.primaryBtn} to="/about">Read More</Link>
              </div>
            </div>
            <div className={styles.whoImageFrame}>
              <img src={whoImg} alt="Who We Are" className={styles.whoImage} />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.sectionGlow} ${styles.glowB}`} />
        <div className={styles.contentLayer}>
          <div className={styles.who}>
            <div className={styles.whyImageFrame}>
              <img src={Lol} alt="" className={styles.whoImage} />
            </div>
            <div className={styles.whoText}>
              <div className={styles.badge}>|| Why Choose Us</div>
              <h2>Experienced <span style={{ color: '#fff' }}>Guides</span></h2>
              <p>
                Our guides are seasoned hunters and anglers with a wealth of knowledge. Customized Adventures: We tailor our trips to your skill level and preferences. Family-Oriented: Activities are designed to be enjoyable and safe for families and kids.
                Inclusive: We actively support and welcome women and veterans.
              </p>
              <div className={styles.cta}>
                <Link className={styles.primaryBtn} to="/whychooseus">Read More</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.adventuresSection}`} style={{ backgroundImage: `url(${AdventureBackground})` }}>
        <div className={`${styles.sectionGlow} ${styles.glowC}`} />
        <div className={styles.contentLayer}>
          <div className={styles.sectionHeader}>
            <img src={fishIcon} alt="" className={styles.fishIcon} />
            <span className={styles.badge}>|| Services</span>
          </div>
          <h2 className={styles.title} style={{ marginBottom: '1rem', textAlign: 'center', fontFamily: 'Anton, sans-serif' }}>
            Our <span style={{ color: '#FF8347' }}>Adventures</span>
          </h2>
          <div className={styles.adventures}>
            <div className={styles.adventureCard}>
              <img className={styles.adventureImage} src={image2} alt="" style={{ margin: '8px', width: '95.9%' }}/>
              <div className={styles.adventureBody}>
                <div className={styles.adventureTitle}>Ice Fishing on Lake Gogebic</div>
                <div>The sun rising over the frozen expanse of Lake Gogebic as you drop your line through the ice. Feel the thrill when a jumbo perch or walleye tugs on your line. We set you up with everything you need and guide you to the best spots. It's just you, the fish, and the wide-open lake</div>
              </div>
            </div>
            <div className={styles.adventureCard}>
              <img className={styles.adventureImage} src={image3} alt="" style={{ margin: '8px', width: '95.9%' }}/>
              <div className={styles.adventureBody}>
                <div className={styles.adventureTitle}>Waterfowl Hunting in Michigan and Wisconsin</div>
                <div>Imagine being out in the early morning mist, the calls of ducks and geese echoing around you. We get you to the hotspots, set up the decoys, and let you take the shot. From puddle ducks to giant honkers, our hunts are all about getting you into the thick of the action.</div>
              </div>
            </div>
            <div className={styles.adventureCard}>
              <img className={styles.adventureImage} src={Rectangle12} alt="" style={{ marginTop: '8px' }} />
              <div className={styles.adventureBody}>
                <div className={styles.adventureTitle}>Turkey Hunting in Michigan and Wisconsin</div>
                <div>There's nothing like the rush of hearing a tom gobble back at your call. We guide you through the best turkey country in Michigan and Wisconsin, setting you up for those perfect encounters. It's about the hunt, the gobble, and the thrill of calling one in close</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.sectionGlow} ${styles.glowD}`} />
        <div className={styles.contentLayer}>
          <div className={styles.testimonialsHeader}>
            <div className={styles.sectionHeader}>
              <img src={fishIcon} alt="" className={styles.fishIcon} />
              <span className={styles.badge}>|| Testimonials</span>
            </div>
            <div className={styles.testimonialsTitle}>What <span className={styles.accent}>Clients</span> Say About Us</div>
          </div>
          <div className={styles.testimonialsGrid}>
            <div className={styles.testimonialCard}>
              <div className={styles.testimonialTop}>
                <div className={styles.avatar} style={{ backgroundImage: `url(${JhonD})` }} />
                <div>
                  <div>Jhon D</div>
                  <div className={styles.stars}>★★★★★</div>
                </div>
              </div>
              <div className={styles.quote}>
                "Ice fishing on Lake Gogebic was an adventure I'll never forget. Hooking into those jumbo perch was a blast!"
              </div>
            </div>
            <div className={styles.testimonialCard}>
              <div className={styles.testimonialTop}>
                <div className={styles.avatar} style={{ backgroundImage: `url(${SarahL})` }} />
                <div>
                  <div>Sarah L</div>
                  <div className={styles.stars}>★★★★★</div>
                </div>
              </div>
              <div className={styles.quote}>
                "The waterfowl hunt was unreal. The setup was perfect, and the ducks were flying. Can't wait to go again!"
              </div>
            </div>
            <div className={styles.testimonialCard}>
              <div className={styles.testimonialTop}>
                <div className={styles.avatar} style={{ backgroundImage: `url(${MikeH})` }} />
                <div>
                  <div>Mike H</div>
                  <div className={styles.stars}>★★★★★</div>
                </div>
              </div>
              <div className={styles.quote}>
                "Turkey hunting with these guys was a blast. They know their stuff and made the whole experience unforgettable."
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.sectionGlow} ${styles.glowE}`} />
        <div className={styles.contentLayer}>
          <div className={styles.sectionHeader}>
            <img src={fishIcon} alt="" className={styles.fishIcon} />
            <span className={styles.badge}>|| Gallery</span>
          </div>
          <h2 className={styles.title} style={{ marginBottom: '2rem', textAlign: 'center', fontFamily: 'Anton, sans-serif' }}>
            From Our <span style={{ color: '#FF8347' }}>Gallery</span>
          </h2>
          <div className={styles.gallery}>
            <div className={styles.tile} style={{ backgroundImage: `url(${image1})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
            <div className={styles.tile} style={{ backgroundImage: `url(${image2})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
            <div className={styles.tile} style={{ backgroundImage: `url(${image3})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
            <div className={styles.tile} style={{ backgroundImage: `url(${image4})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
            <div className={styles.tile} style={{ backgroundImage: `url(${image5})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
            <div className={styles.tile} style={{ backgroundImage: `url(${image6})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
            <div className={styles.tile} style={{ backgroundImage: `url(${image7})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
            <div className={styles.tile} style={{ backgroundImage: `url(${image8})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
          </div>
          <div className={styles.galleryCta}>
            <Link className={styles.primaryBtn} to="/gallery">View Gallery</Link>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.sectionGlow} ${styles.glowB}`} />
        <div className={styles.contentLayer}>
          <div className={styles.infoGrid}>
            <div className={styles.infoCard}>
              <h3>Hunting Adventures</h3>
              <p>
                Our hunting trips are tailored to provide thrilling and successful experiences. We specialize in a variety of hunts, including turkey hunting, where the pursuit is as exhilarating as the harvest. Our expert guides share their extensive knowledge and tips to enhance your hunting skills, ensuring you have the best chance at a successful hunt. We prioritize safety and enjoyment, making our hunts suitable for individuals and families alike.
              </p>
            </div>
            <div className={styles.infoCard}>
              <h3>Fishing Excursions</h3>
              <p>
                Join us for an unforgettable fishing adventure, whether you're casting a line for the first time or aiming for that trophy catch. We take pride in knowing the best spots and techniques to help you reel in an impressive catch. Our guides are experienced anglers who are eager to share their insights and create a rewarding fishing experience for everyone.
              </p>
            </div>
            <div className={styles.infoCard}>
              <h3>Family-Friendly Environment</h3>
              <p>
                We understand the importance of family time and offer adventures that are perfect for all ages. Our hunts and fishing trips are designed to be educational, exciting, and safe for kids, ensuring that everyone in the family can participate and create cherished memories together.
              </p>
            </div>
            <div className={styles.infoCard}>
              <h3>History of Satisfaction</h3>
              <p>
                Our mission is deeply rooted in our passion for the outdoors and our way of life. We are committed to sharing the exceptional fishing and hunting opportunities that Wisconsin and Michigan have to offer with everyone. Additionally, we proudly support veterans and other service members, aiming to provide memorable outdoor experiences as a token of gratitude for their service and sacrifice.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}