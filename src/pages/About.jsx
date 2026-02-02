import { Link } from 'react-router';
import ContactSection from '../components/ContactSection';
import aboutHero from '../images/About-Hero.png';
import whoImg from '../images/WhoWeAre.png';
import fishIcon from '../images/fish-icon.png';
import g1 from '../images/gallery/Image-1.png';
import g2 from '../images/gallery/Image-2.png';
import g3 from '../images/gallery/Image-3.png';
import g4 from '../images/gallery/Image-4.png';
import g5 from '../images/gallery/Image-5.png';
import g6 from '../images/gallery/Image-6.png';
import g8 from '../images/gallery/Image-8.png';
import g7 from '../images/gallery/Image7.png';
import boydImg from '../images/team/boyd.jpg';
import clayImg from '../images/team/clay.jpg';
import jacobImg from '../images/team/jacob.jpg';
import willImg from '../images/team/will.jpg';
import styles from './About.module.css';

export default function About() {
  const teamMembers = [
    {
      name: 'Boyd',
      role: 'Owner',
      image: boydImg,
      description: "Boyd's love of the outdoors began as a child when his dad would take him deer hunting and duck hunting. If you were ever looking for Boyd he was likely building a goose pit at a remote spot set up or having lunch at Boyd's and not taking long and Boyd had begun to get bored hunting for himself."
    },
    {
      name: 'Clay',
      role: 'Hunting guide',
      image: clayImg,
      description: "Clay was born and raised outside of Waupun, Wisconsin where he spent much of his childhood camping a guess at fishing pole exploring the family's property. Can even likely be found in the woods chasing, or at some goose and deer hunting which sparked his love for the outdoors."
    },
    {
      name: 'Will',
      role: 'Hunting guide',
      image: willImg,
      description: "Will was born and raised in Horicon, Wisconsin and ever since he can remember he was out in the outdoors. Will's start of having when he was 12 years old was when he started off with hunting and at that point nothing could make him inside."
    },
    {
      name: 'Jacob',
      role: 'Hunting guide',
      image: jacobImg,
      description: "Jacob's entrance to the guide service and passion started with his love for dogs, and hunting. Along with his wife, Amanda, Jacob has been able to be on various states and has become based certified. About 7 years ago Jacob developed another passion."
    }
  ];

  const infoCards = [
    {
      title: 'Hunting Adventures',
      description: 'Our hunting trips are tailored to provide thrilling and successful experiences. We specialize in a variety of hunts, including turkey hunting, where the pursuit is as exhilarating as the harvest. Our expert guides share their extensive knowledge and tips to enhance your hunting skills, ensuring you have the best chance at a successful hunt. We prioritize safety and enjoyment, making our hunts suitable for individuals and families alike.'
    },
    {
      title: 'Fishing Excursions',
      description: "Join us for an unforgettable fishing adventure, whether you're casting a line for the first time or aiming for that trophy catch. We take pride in knowing the best spots and techniques to help you reel in an impressive catch. Our guides are experienced anglers who are eager to share their insights and create a rewarding fishing experience for everyone."
    },
    {
      title: 'Family-Friendly Environment',
      description: 'We understand the importance of family time and offer adventures that are perfect for all ages. Our hunts and fishing trips are designed to be educational, exciting, and safe for kids, ensuring that everyone in the family can participate and create cherished memories together.'
    },
    {
      title: 'History of Satisfaction',
      description: 'Our mission is deeply rooted in our passion for the outdoors and our way of life. We are committed to sharing the exceptional fishing and hunting opportunities that Wisconsin and Michigan have to offer with everyone. Additionally, we proudly support veterans and other service members, aiming to provide memorable outdoor experiences as a token of gratitude for their service and sacrifice.'
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero} style={{ backgroundImage: `url(${aboutHero})` }}>
        <div className={styles.overlay} />
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>About Us</h1>
          <p className={styles.heroDescription}>We Have been offering unforgettable fishing experiences for the past six years, specializing in jumbo perch and more. Our services accommodate small groups, large groups, and are family-friendly</p>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.whoWeAre}>
            <div className={styles.whoText}>
              <h2 className={styles.sectionHeading}>
                <span className={styles.whoLabel} >Who</span>{' '}
                <span className={styles.accentText}>We Are</span>
              </h2>
              <p className={styles.description} style={{ fontSize: '25px' }}>
                Boyd Sutfin. Boyd has over 16 years of experience guiding and a lifetime of experience hunting and fishing. Boyd's passion for the outdoors is truly what grew this business and made it successful. Boyd has a drive like no other to provide the best possible outcome for his clients. Boyd is the main contact for the business.
Most of you have fished with Boyd and you all know what a great guide he is . I wish him all the best with being on his own . All those that have trips booked for next year or are ready to book call Boyd at.    1 (920) 382-7053 to reconfirm your dates
              </p>
            </div>
            <div className={styles.whoImageWrapper}>
              <div>
                <div
                  className={styles.whoImage}
                  style={{ backgroundImage: `url(${whoImg})`, height: '78vh' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className={styles.section} style={{ background: '#000' }}>
        <div className={styles.container}>
          <h2 className={styles.centerTitle}>
            <span className={styles.ourLabel}>Our</span>{' '}
            <span className={styles.accentText}>Team</span>
          </h2>
          <div className={styles.teamGrid}>
            {teamMembers.map((member, index) => (
              <div key={index} className={styles.teamCard}>
                <div 
                  className={styles.teamImage} 
                  style={{ backgroundImage: `url(${member.image})` }} 
                />
                <div className={styles.teamContent}>
                  <h3 className={styles.teamName}>{member.name}</h3>
                  <p className={styles.teamRole}>{member.role}</p>
                  <p className={styles.teamDescription}>{member.description}</p>
                  <a href="#" className={styles.readMore}>
                    Read More
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview Section */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.galleryHeader}>
            <img src={fishIcon} alt="" className={styles.fishIcon} style={{ width: '30px', transform: 'rotate(85deg)' }}/>
            <span className={styles.galleryBadge}>|| Gallery</span>
          </div>
          <h2 className={styles.centerTitle}>
            <span className={styles.fromLabel}>From Our</span>{' '}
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
          </div>
          <div className={styles.galleryCta}>
            <Link className={styles.primaryBtn} to="/gallery" style={{ color: '#fff', textDecoration: 'none' }}>View Gallery</Link>
          </div>
        </div>
      </section>

      {/* Info Cards Section */}
      <section className={styles.section} style={{ background: '#000' }}>
        <div className={styles.container}>
          <div className={styles.infoGrid}>
            {infoCards.map((card, index) => (
              <div key={index} className={styles.infoCard}>
                <h3 className={styles.infoTitle}>{card.title}</h3>
                <p className={styles.infoDescription}>{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <ContactSection />
    </>
  );
}