import affiliateLogo1 from "../assets/logos/affiliate-1-copy.png";
import affiliateLogo2 from "../assets/logos/affiliate-2.png";
import affiliateLogo3 from "../assets/logos/affiliate-3.png";
import styles from "../styles/AffiliationsHomepage.module.css";
import Header from "./Header";

const AffiliationsHomepage = () => {
  return (
    <section className={styles["section"]}>
      <Header name="Trusted By & Affiliated With" />
      <div className={styles["affiliations"]}>
        <img
          className={styles["affiliate1"]}
          src={affiliateLogo3}
          alt="Affiliate 1"
        />
        <img
          className={styles["affiliate2"]}
          src={affiliateLogo1}
          alt="Affiliate 2"
        />
        <img
          className={styles["affiliate3"]}
          src={affiliateLogo2}
          alt="Affiliate 3"
        />
      </div>
    </section>
  );
};

export default AffiliationsHomepage;
