import HeroBg from "../assets/images/christopher-burns-8KfCR12oeUM-unsplash.jpg";
import styles from "../styles/Hero.module.css";
import CTABtn from "./CTABtn";

const Hero = () => {
  return (
    <div className={styles["hero"]}>
      <img
        className={styles["hero-bg"]}
        src={HeroBg}
        alt="Construction background"
      />
      <div className={styles["hero-body"]}>
        <h1>Commercial and Healthcare Construction</h1>
        <p>Reduce costs and liability. Increase efficiency and assurance.</p>
        <CTABtn name="Contact Us" />
      </div>
    </div>
  );
};

export default Hero;
