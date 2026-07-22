import styles from "../styles/ContactForm.module.css";
import CTABtn from "./CTABtn";
import Header from "./Header";

const ContactForm = () => {
  return (
    <section className={styles["section"]}>
      <Header name="Contact Us" />
      <form action="">
        <div>
          <label htmlFor="name">
            Name <span className={styles["asterisk"]}>*</span>
          </label>
          <input id="name" type="text" />
        </div>
        <div>
          <label htmlFor="email">
            Email <span className={styles["asterisk"]}>*</span>
          </label>
          <input id="email" type="text" />
        </div>
        <div>
          <label htmlFor="message">
            Message <span className={styles["asterisk"]}>*</span>
          </label>
          <textarea id="message" className={styles["message-input"]} />
        </div>
        <CTABtn name="Submit" />
      </form>
    </section>
  );
};

export default ContactForm;
