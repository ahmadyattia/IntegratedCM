import Hero from "../components/Hero";
import ServicesHomepage from "../components/ServicesHomepage";
import Navbar from "../layouts/Navbar";
// import midPageImg from "../assets/images/christopher-burns-8KfCR12oeUM-unsplash.jpg";
import midPageImg from "../assets/images/—Pngtree—arc welding in construction area_15513769.png";

import styles from "../styles/Home.module.css";
import WeCareAboutYourProject from "../components/WeCareAboutYourProject";
import AffiliationsHomepage from "../components/AffiliationsHomepage";
import Testimonials from "../components/Testimonials";
import ContactForm from "../components/ContactForm";
import Footer from "../layouts/Footer";

const Home = () => {
  return (
    <div>
      <header>
        <Navbar />
      </header>
      <main>
        <Hero />
        <ServicesHomepage />
        <img
          className={styles["mid-page-img"]}
          src={midPageImg}
          alt="Construction background"
        />
        <WeCareAboutYourProject />
        <AffiliationsHomepage />
        <Testimonials />
        {/* <div className={styles["h-line"]}></div> */}
        <ContactForm />
        <Footer />
      </main>
    </div>
  );
};

export default Home;
