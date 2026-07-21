import Hero from "../components/Hero";
import ServicesHomepage from "../components/ServicesHomepage";
import Navbar from "../layouts/Navbar";
import midPageImg from "../assets/images/christopher-burns-8KfCR12oeUM-unsplash.jpg";
import styles from "../styles/Home.module.css";
import WeCareAboutYourProject from "../components/WeCareAboutYourProject";
import AffiliationsHomepage from "../components/AffiliationsHomepage";
import Testimonials from "../components/Testimonials";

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
      </main>
    </div>
  );
};

export default Home;
