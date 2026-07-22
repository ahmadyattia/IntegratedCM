import styles from "../styles/Testimonials.module.css";
import backwardArrow from "../assets/icons/chevron_backward_20dp_F58029_FILL0_wght400_GRAD0_opsz20.svg";
import forwardArrow from "../assets/icons/chevron_forward_20dp_F58029_FILL0_wght400_GRAD0_opsz20.svg";
import testimonialIcon from "../assets/icons/comment_20dp_F58029_FILL0_wght400_GRAD0_opsz20.svg";
import useMediaQuery from "../hooks/useMediaQuery";
import { useState } from "react";
import Header from "./Header";

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const isMobile = useMediaQuery("(max-width: 750px)");

  console.log(currentIndex);
  const slidesCount = isMobile ? 4 : 2;

  const handleSlidingBackward = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prevIndex) => prevIndex - 1);
    }
  };

  const handleSlidingForward = () => {
    if (currentIndex < slidesCount - 1) {
      setCurrentIndex((prevIndex) => prevIndex + 1);
    }
  };

  return (
    <section className={styles["section"]}>
      <Header name="Testimonials" />

      <div className={styles["wrapper"]}>
        <div
          id="slider"
          className={styles["slider"]}
          style={{
            transform: `translateX(-${currentIndex * 100}%)`,
            maxWidth: isMobile ? "21rem" : "42rem",
          }}
        >
          <article
            className={styles["testimonial"]}
            style={{
              minWidth: isMobile ? "calc(100% - 0.4rem)" : "calc(50% - 0.4rem)",
            }}
          >
            <div>
              <img src={testimonialIcon} alt="" />
              <p className={styles["comment"]}>
                Not only did they fully understand medical construction and the
                needs we have for a clean environment, but they understand the
                issues we faced as a facility and the political organization
                within which we worked. It made dealing with them a pleasure.
              </p>
            </div>
            <div className={styles["testimonial-footer"]}>
              <hr />
              <p>
                Nelson Smith <br />
                St. Francis Medical Center
              </p>
            </div>
          </article>
          <article
            className={styles["testimonial"]}
            style={{
              minWidth: isMobile ? "calc(100% - 0.4rem)" : "calc(50% - 0.4rem)",
            }}
          >
            <div>
              <img src={testimonialIcon} alt="" />
              <p className={styles["comment"]}>
                Managing construction in the middle of active and ongoing acute
                care activities requires specialized knowledge and experience,
                while maintaining sensitivity to our staff’s and patient’s
                needs. Integrated HCM delivers on all counts.
              </p>
            </div>
            <div className={styles["testimonial-footer"]}>
              <hr />
              <p>
                Andy Goldschmidt <br />
                Providence Health and Services
              </p>
            </div>
          </article>
          <article
            className={styles["testimonial"]}
            style={{
              minWidth: isMobile ? "calc(100% - 0.4rem)" : "calc(50% - 0.4rem)",
            }}
          >
            <div>
              <img src={testimonialIcon} alt="" />
              <p className={styles["comment"]}>
                Not only did they fully understand medical construction and the
                needs we have for a clean environment, but they understand the
                issues we faced as a facility and the political organization
                within which we worked. It made dealing with them a pleasure.
              </p>
            </div>
            <div className={styles["testimonial-footer"]}>
              <hr />
              <p>
                Nelson Smith <br />
                St. Francis Medical Center
              </p>
            </div>
          </article>
          <article
            className={styles["testimonial"]}
            style={{
              minWidth: isMobile ? "calc(100% - 0.4rem)" : "calc(50% - 0.4rem)",
            }}
          >
            <div>
              <img src={testimonialIcon} alt="" />
              <p className={styles["comment"]}>
                Managing construction in the middle of active and ongoing acute
                care activities requires specialized knowledge and experience,
                while maintaining sensitivity to our staff’s and patient’s
                needs. Integrated HCM delivers on all counts.
              </p>
            </div>
            <div className={styles["testimonial-footer"]}>
              <hr />
              <p>
                Andy Goldschmidt <br />
                Providence Health and Services
              </p>
            </div>
          </article>
        </div>
        <div className={styles["arrows-wrapper"]}>
          <div
            id="back-btn"
            onClick={handleSlidingBackward}
            className={styles["arrows"]}
          >
            <img src={backwardArrow} alt="Slide backward" />
          </div>
          <span>
            {currentIndex + 1} / {slidesCount}
          </span>
          <div
            id="next-btn"
            onClick={handleSlidingForward}
            className={styles["arrows"]}
          >
            <img src={forwardArrow} alt="Slide forward" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
